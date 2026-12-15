# Sprint 2 - 2026-12-15

Enllaç a Jira: [Backlog Projecte Kanban](https://daviddam2.atlassian.net/jira/software/projects/KBAN/boards/34/backlog)

Enllaç a GitHub: [Repositori GitHub](https://github.com/DavidbfDAM2/ProjecteKanban/)

Al [Sprint 1](Sprint1.md) vam definir l’esquema MySQL i vam preparar un primer tauler estàtic. En aquest sprint hem afegit una API que permet comprovar la connexió amb MySQL i hem ampliat el prototip de la interfície WPF.

## Tasques a Jira:

El seguiment de les tasques i les assignacions es pot consultar al [backlog de Jira](https://daviddam2.atlassian.net/jira/software/projects/KBAN/boards/34/backlog).

## Planificació i resultat de les tasques

### API i base de dades

- Hem incorporat una [solució ASP.NET Core](../src/api/ProjecteKanbanAPI.sln) separada de l’aplicació WPF.
- Hem implementat la ruta [`GET /api/health`](../src/api/KanbanAPI/Controllers/HealthController.cs) per comprovar la connexió amb MySQL i consultar el nom i la versió de la base de dades.
- Hem afegit l’opció `init-db`, que executa el [script `init.sql`](../src/api/database/init.sql) per crear les taules si encara no existeixen a la base de dades configurada.
- Hem creat els fitxers dels controladors, serveis i models per a usuaris, projectes, membres de projecte, columnes i tasques. Queda pendent implementar-ne les operacions.

### Interfície WPF

- La [finestra principal](../src/app/ProjecteKanban/ProjecteKanban/MainWindow.xaml) incorpora una barra lateral amb projectes de mostra. El [tauler](../src/app/ProjecteKanban/ProjecteKanban/Views/TaulerView.xaml) fa servir estils compartits i mostra nous botons per afegir columnes, obrir les opcions i gestionar responsables. El tauler encara mostra dades de prova i els botons nous encara no estan connectats a les seves accions.
- Hem preparat el formulari de [nova tasca](../src/app/ProjecteKanban/ProjecteKanban/Views/NovaTascaWindow.xaml), amb camps per al nom, la descripció, el responsable, la data prevista de finalització i la prioritat. També hem dissenyat la finestra de [gestió de responsables](../src/app/ProjecteKanban/ProjecteKanban/Views/ResponsablesWindow.xaml), amb una llista de mostra i un formulari d’edició. Les dues finestres són prototips visuals.
- Hem afegit una [pantalla d’inici de sessió](../src/app/ProjecteKanban/ProjecteKanban/Views/LoginView.xaml.cs) que comprova si s’han omplert el nom d’usuari i la contrasenya. L’autenticació i el registre encara no estan implementats.

## Evolució del Git:

- [`8339d75`](https://github.com/DavidbfDAM2/ProjecteKanban/commit/8339d75): incorporació de l’API i preparació de la connexió amb MySQL.
- [`d9bee24`](https://github.com/DavidbfDAM2/ProjecteKanban/commit/d9bee24): reorganització de la solució de l’API i correcció dels noms de carpeta.
- [`7cee090`](https://github.com/DavidbfDAM2/ProjecteKanban/commit/7cee090): incorporació de les finestres de nova tasca i gestió de responsables.
- [`a4e6841`](https://github.com/DavidbfDAM2/ProjecteKanban/commit/a4e6841): creació dels fitxers de controladors, serveis i models de l’API.

## Pendents per al proper sprint

- Implementar les operacions de l’API i connectar-hi l’aplicació WPF perquè el tauler carregui projectes, columnes i tasques de MySQL.
- Connectar els formularis i els botons del tauler perquè es puguin crear i moure tasques i gestionar responsables.
- Implementar l’autenticació i el registre d’usuaris.

