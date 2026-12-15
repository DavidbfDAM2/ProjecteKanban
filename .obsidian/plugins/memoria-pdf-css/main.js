const {Plugin,Notice,MarkdownRenderer,Component,parseYaml,loadPrism}=require('obsidian');
const fs=require('fs'),path=require('path'),os=require('os');
const {pathToFileURL}=require('url');
async function prepareCodeBlocks(root) {
  root.querySelectorAll('.copy-code-button').forEach(button => button.remove());
  let prismReady;
  for (const pre of root.querySelectorAll('pre')) {
    const code = pre.querySelector('code');
    if (!code) continue;

    code.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
    const hasLanguage = /(?:^|\s)lang(?:uage)?-\S+/i.test(`${code.className} ${pre.className}`);
    if (hasLanguage && !code.querySelector('.token') && typeof loadPrism === 'function') {
      prismReady ??= loadPrism().catch(() => null);
      const prism = await prismReady;
      if (!code.querySelector('.token')) prism?.highlightElement(code);
    }

    // Keep Prism's token classes when dividing the block into printable lines.
    code.normalize();
    const lines = [document.createDocumentFragment()];
    const nodes = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
    for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
      const parts = node.data.split(/\r\n?|\n/);
      parts.forEach((part, index) => {
        if (index) lines.push(document.createDocumentFragment());
        if (!part) return;

        let content = document.createTextNode(part);
        for (let parent = node.parentElement; parent !== code; parent = parent.parentElement) {
          if (!parent.classList.contains('token')) continue;
          const token = document.createElement('span');
          token.className = parent.className;
          token.append(content);
          content = token;
        }
        lines.at(-1).append(content);
      });
    }
    // Markdown renderers include a terminal newline after the last source line.
    if (lines.length > 1 && !lines.at(-1).hasChildNodes()) lines.pop();

    const block = document.createElement('div');
    block.className = 'memoria-code-block';
    for (const line of lines) {
      const row = document.createElement('pre');
      row.className = 'memoria-code-line';
      const text = document.createElement('code');
      text.append(line.hasChildNodes() ? line : '\u00a0');
      row.append(text);
      block.append(row);
    }
    pre.replaceWith(block);
  }
}

function prepareDocument(meta) {
  const root = document.querySelector('#content');
  root.querySelectorAll('script,iframe,object,embed').forEach(element => element.remove());

  let references = false;
  for (const node of root.children) {
    if (node.tagName === 'H1') references = /BIBLIOGRAFIA/i.test(node.textContent);
    else if (references && node.tagName === 'P' && !node.textContent.startsWith('[Substitueix')) {
      node.classList.add('referencia');
    }
  }

  [...root.querySelectorAll('h1')].slice(1).forEach(heading => {
    heading.dataset.memoriaChapter = 'true';
  });

  if (meta.index === true) {
    const toc = document.createElement('nav');
    toc.className = 'toc';
    const title = document.createElement('div');
    title.className = 'toc-title';
    title.textContent = 'Índex';
    const list = document.createElement('ul');
    toc.append(title, list);

    root.querySelectorAll('h1,h2,h3').forEach((heading, index) => {
      if (!heading.id) {
        let id = `apartat-${index}`;
        while (document.getElementById(id)) id += '-';
        heading.id = id;
      }
      heading.dataset.memoriaHeading = String(index);
      const item = document.createElement('li');
      item.className = `level-${heading.tagName[1]}`;
      const link = document.createElement('a');
      link.setAttribute('href', `#${encodeURIComponent(heading.id)}`);
      link.dataset.memoriaEntry = String(index);
      for (const [className, value] of [
        ['toc-label', heading.textContent.trim()], ['toc-dots', ''], ['toc-page', '']
      ]) {
        const span = document.createElement('span');
        span.className = className;
        span.textContent = value;
        link.append(span);
      }
      item.append(link);
      list.append(item);
    });
    root.prepend(toc);
  }

  if (meta.portada === true) {
    const cover = document.createElement('section');
    cover.className = 'cover';
    cover.dataset.memoriaCover = 'true';
    function add(className, values) {
      const element = document.createElement('div');
      element.className = className;
      values.filter(Boolean).forEach((value, index) => {
        if (index) element.append(document.createElement('br'));
        element.append(document.createTextNode(String(value)));
      });
      cover.append(element);
    }
    add('cover-centre', [meta.departament, meta.centre]);
    add('cover-kind', ['Memòria del projecte final']);
    add('cover-title', [meta.titol || 'Memòria del projecte']);
    add('cover-subtitle', [meta.subtitol]);
    add('cover-details', [
      meta.estudis, meta.grup, meta.modul, meta.tutor && 'Tutor/a: ' + meta.tutor,
      meta.autor && 'Autor/a: ' + meta.autor, meta.curs, [meta.lloc, meta.data].filter(Boolean).join(', ')
    ]);
    root.prepend(cover);
  }
}

async function paginateDocument(meta) {
  await document.fonts.ready;
  await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
  await window.PagedPolyfill.preview();
  const pages = [...document.querySelectorAll('.pagedjs_page')];
  if (!pages.length) throw new Error('No s’ha pogut paginar el document.');

  const hasCover = meta.portada === true;
  if (hasCover) {
    const coverSelector = '[data-memoria-cover]';
    if (!pages[0].querySelector(coverSelector)) throw new Error('No s’ha pogut identificar la portada.');
    if (pages.slice(1).some(page => page.querySelector(coverSelector))) {
      throw new Error('La portada ocupa més d’una pàgina. Redueix-ne el contingut o la mida al CSS.');
    }
  }

  const locations = new Map();
  pages.forEach((page, index) => {
    const number = index + (hasCover ? 0 : 1);
    if (number === 0) return;
    page.style.position = 'relative';
    const startsChapter = !!page.querySelector('h1');
    if (startsChapter && (hasCover || meta.index === true)) page.classList.add('inicio-capitol');
    for (const heading of page.querySelectorAll('[data-memoria-heading]')) {
      const key = heading.dataset.memoriaHeading;
      if (!locations.has(key)) locations.set(key, number);
    }

    const footer = document.createElement('div');
    footer.className = 'memoria-footer';
    footer.textContent = String(number);
    page.append(footer);

    const oddPage = number % 2 !== 0;
    const headerText = oddPage
      ? meta.titol_breu || meta.titol
      : [meta.autor, meta.data].filter(Boolean).join(' · ');
    if (headerText && !startsChapter) {
      const header = document.createElement('div');
      header.className = 'memoria-header ' + (oddPage ? 'senar' : 'parell');
      header.textContent = headerText;
      page.append(header);
    }
  });
  for (const entry of document.querySelectorAll('.pagedjs_pages [data-memoria-entry]')) {
    const number = locations.get(entry.dataset.memoriaEntry);
    if (number === undefined) throw new Error('No s’ha trobat un destí de l’índex.');
    entry.querySelector('.toc-page').textContent = String(number);
  }
  window.memoriaReady = true;
}
module.exports=class extends Plugin{
 onload(){this.addCommand({id:'exportar-memoria',name:'Exportar memòria a PDF',callback:()=>this.export().catch(e=>new Notice('No s’ha exportat: '+e.message,12000))});}
 async export(){if(this.busy)return;this.busy=true;let host,component,win,temp;try{const file=this.app.workspace.getActiveFile();if(!file||file.extension!=='md')throw new Error('Obre una nota Markdown.');const raw=await this.app.vault.read(file);const match=raw.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\s*\r?\n/);const meta=match?parseYaml(match[1])||{}:{};const body=raw.slice(match?match[0].length:0);const base=this.app.vault.adapter.getBasePath(),dir=path.join(base,this.manifest.dir),css=fs.readFileSync(path.join(path.dirname(path.join(base,file.path)),'memoria-pdf.css'),'utf8'),paged=fs.readFileSync(path.join(dir,'paged.js'),'utf8');host=document.createElement('div');host.style.cssText='position:absolute;left:-20000px;width:155mm;';document.body.append(host);component=new Component();component.load();await MarkdownRenderer.render(this.app,body,host,file.path,component);if(host.querySelector('.mermaid,iframe,video,audio'))throw new Error('Exporta els diagrames Mermaid com a imatges abans d’exportar.');
 await prepareCodeBlocks(host);
 for(const img of host.querySelectorAll('img')){const src=img.getAttribute('src')||'';if(src.startsWith('data:'))continue;const link = img.getAttribute('data-src') || src;
let target;

if (link.startsWith('app://')) {
  const resourceUrl = new URL(link);
  let imagePath = decodeURIComponent(resourceUrl.pathname);

  // A Windows, Obsidian dona una ruta com /C:/Users/...
  if (path.sep === '\\' && /^\/[a-z]:\//i.test(imagePath)) {
    imagePath = imagePath.slice(1);
  }

  const relativePath = path.relative(base, imagePath);
  const isInsideVault =
    relativePath !== '' &&
    relativePath !== '..' &&
    !relativePath.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relativePath);

  if (isInsideVault) {
    const vaultPath = relativePath.split(path.sep).join('/');
    const entry = this.app.vault.getAbstractFileByPath(vaultPath);

    if (entry && typeof entry.extension === 'string') {
      target = entry;
    }
  }
} else {
  target = this.app.metadataCache.getFirstLinkpathDest(
    decodeURIComponent(link).split('|')[0],
    file.path
  );
}if(!target)throw new Error('No es troba la imatge local: '+link);const mime={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',svg:'image/svg+xml',webp:'image/webp',gif:'image/gif'}[target.extension];if(!mime)throw new Error('Format d’imatge no compatible: '+target.extension);img.src='data:'+mime+';base64,'+Buffer.from(await this.app.vault.readBinary(target)).toString('base64');}host.querySelectorAll('script,iframe,object,embed,link,style').forEach(e=>e.remove());host.querySelectorAll('*').forEach(e=>[...e.attributes].filter(a=>/^on/i.test(a.name)).forEach(a=>e.removeAttribute(a.name)));const safe=JSON.stringify(meta).replace(/</g,'\\u003c'),script=prepareDocument.toString()+'\n'+paginateDocument.toString()+`\nconst meta=${safe};prepareDocument(meta);paginateDocument(meta).catch(e=>window.memoriaError=e.message);`;const html='<!doctype html><html lang="ca"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; font-src data:; connect-src data:"><style>'+css+'</style><script>window.PagedConfig={auto:false};</script><script>'+paged.replace(/<\/script/gi,'<\\/script')+'</script></head><body><main id="content">'+host.innerHTML+'</main><script>'+script+'</script></body></html>';temp=fs.mkdtempSync(path.join(os.tmpdir(),'memoria-css-'));const input=path.join(temp,'memoria.html');fs.writeFileSync(input,html);const electron=require('electron'),remote=electron.remote||electron;if(!remote.BrowserWindow)throw new Error('El motor d’impressió d’Obsidian no està disponible.');win=new remote.BrowserWindow({show:false,webPreferences:{nodeIntegration:false,contextIsolation:true}});new Notice('Calculant les pàgines i l’índex…');await win.loadURL(pathToFileURL(input).href);const start=Date.now();let ready=false;while(Date.now()-start<90000){const state=await win.webContents.executeJavaScript('({ready:!!window.memoriaReady,error:window.memoriaError})');if(state.error)throw new Error(state.error);if(state.ready){ready=true;break;}await new Promise(r=>setTimeout(r,200));}if(!ready)throw new Error('S’ha superat el temps de paginació. No s’ha substituït el PDF anterior.');const bytes=await win.webContents.printToPDF({printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});const output=path.dirname(path.join(base,file.path));fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,file.basename+'.pdf'),bytes);new Notice('PDF generat: '+file.basename+'.pdf',5000);}finally{if(win)win.destroy();if(component)component.unload();if(host)host.remove();if(temp){try{fs.unlinkSync(path.join(temp,'memoria.html'));fs.rmdirSync(temp);}catch{}}this.busy=false;}}
};
