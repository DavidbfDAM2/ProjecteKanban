# Sprint 1 - 2026-11-24

Enllaç a Jira: [Backlog Projecte Kanban](https://daviddam2.atlassian.net/jira/software/projects/KBAN/boards/34/backlog)

Enllaç a GitHub: [Repositori GitHub](https://github.com/DavidbfDAM2/ProjecteKanban/)

## Tasques a Jira:

![Jira Sprint1](/documentacio/imatges/KANBAN_Sprint1.png)

Les tasques tenen definit quin membre de l'equip ha fet cadascuna. Les tasques que no tenen membre assignat és perquè s'han fet conjuntament, o bé, cadascú a fet una part.

## Planificació i repartició de les tasques fetes:

### En Equip

En base a l'enunciat proposat, hem decidit les tasques i ens les hem repartit.
Definim classes principals i pensem les taules i relacions de la Base de Dades.
Decidim dissenyar la Base de Dades amb MySQL Workbench perquè és l'eina que coneixem i tenim experiència amb el llenguatge SQL.

## Evolució del Git:

![CapturaDia18](/documentacio/imatges/CapturesGit/Comit_dia18.png)

![CapturaDia24](/documentacio/imatges/CapturesGit/Comit_dia24.png)

![CapturaDia25](/documentacio/imatges/CapturesGit/Comit_dia25.png)

## Captures de pantalla del contingut dels fitxers i pantalles del projecte:

### Fitxer: /src/app/ProjecteKanban/ProjecteKanban/Views/TaulerView.xaml
  

```xml
<UserControl x:Class="ProjecteKanban.Views.TaulerView"

             xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"

             xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"

             xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"

             xmlns:d="http://schemas.microsoft.com/expression/blend/2008"

             xmlns:local="clr-namespace:ProjecteKanban.Views"

             mc:Ignorable="d"

             d:DesignHeight="450" d:DesignWidth="800">

    <UserControl.Resources>

        <Style x:Key="EstilColumna" TargetType="Border">

            <Setter Property="Background" Value="#A18172" />

            <Setter Property="CornerRadius" Value="10" />

            <Setter Property="Margin" Value="6,0" />

            <Setter Property="Padding" Value="12" />

        </Style>

        <Style x:Key="EstilTitolColumna" TargetType="TextBlock">

            <Setter Property="Background" Value="#F5EFEC" />

            <Setter Property="FontWeight" Value="SemiBold" />

            <Setter Property="TextAlignment" Value="Center" />

        </Style>

        <Style x:Key="EstilBotoAfegir" TargetType="Button">

            <Setter Property="Content" Value="+" />

            <Setter Property="Width" Value="32" />

            <Setter Property="Height" Value="28" />

            <Setter Property="HorizontalAlignment" Value="Right" />

        </Style>

    </UserControl.Resources>

  

    <Grid Background="#E8EBED">

        <Grid Margin="18">

            <Grid.RowDefinitions>

                <RowDefinition Height="Auto" />

                <RowDefinition Height="*" />

            </Grid.RowDefinitions>

  

            <TextBlock Margin="6,0,6,14"

                       Text="Projecte de prova"

                       FontSize="22"

                       FontWeight="SemiBold" />

  

            <Grid Grid.Row="1">

                <Grid.ColumnDefinitions>

                    <ColumnDefinition Width="*" />

                    <ColumnDefinition Width="*" />

                    <ColumnDefinition Width="*" />

                </Grid.ColumnDefinitions>

  

                <Border Grid.Column="0" Style="{StaticResource EstilColumna}">

                    <DockPanel>

                        <Button DockPanel.Dock="Bottom" Style="{StaticResource EstilBotoAfegir}" />

                        <TextBlock DockPanel.Dock="Top" Text="ToDo" Style="{StaticResource EstilTitolColumna}" />

                        <StackPanel Margin="0,10">

                            <Border Background="#F5EFEC" CornerRadius="6" Padding="10">

                                <TextBlock Text="Tasca de prova" TextWrapping="Wrap" />

                            </Border>

                        </StackPanel>

                    </DockPanel>

                </Border>

  

                <Border Grid.Column="1" Style="{StaticResource EstilColumna}">

                    <DockPanel>

                        <Button DockPanel.Dock="Bottom" Style="{StaticResource EstilBotoAfegir}" />

                        <TextBlock DockPanel.Dock="Top" Text="Doing" Style="{StaticResource EstilTitolColumna}" />

                        <StackPanel Margin="0,10" />

                    </DockPanel>

                </Border>

  

                <Border Grid.Column="2" Style="{StaticResource EstilColumna}">

                    <DockPanel>

                        <Button DockPanel.Dock="Bottom" Style="{StaticResource EstilBotoAfegir}" />

                        <TextBlock DockPanel.Dock="Top" Text="Done" Style="{StaticResource EstilTitolColumna}" />

                        <StackPanel Margin="0,10" />

                    </DockPanel>

                </Border>

            </Grid>

        </Grid>

    </Grid>

</UserControl>
```

### Fitxer: /src/app/ProjecteKanban/ProjecteKanban/Classes/Columna.cs

```csharp

using System;

using System.Collections.Generic;

using System.Linq;

using System.Text;

using System.Threading.Tasks;

  

namespace ProjecteKanban.Classes

{

    internal class Columna

    {

        // CAMPS PRIVATS

        private int _columnaId;

        private int _idProjecte;

        private string _nomColumna;

  

        // PROPIETATS

        public int ColumnaId

        {

            get { return _columnaId; }

        }

  

        public int IdProjecte

        {

            get { return _idProjecte; }

        }

  

        public string NomColumna

        {

            get { return _nomColumna; }

        }

  

        // CONSTRUCTORS

        public Columna (int columnaId, int idProjecte, string nomColumna)

        {

            AssignarIdColumna(columnaId);

            AssignarIdProjecte(idProjecte);

            AssignarNomColumna(nomColumna);

        }

  

        // MÈTODES DE LA CLASSE

        private void AssignarIdColumna(int columnaId)   // Els identificadors de columna i de projecte han de ser positius i només s'assignen en crear la columna

        {

            if(columnaId <= 0)

            {

                throw new ArgumentOutOfRangeException(nameof(columnaId), "L'identificador de columna ha de ser superior a '0'");

            }

            this._columnaId = columnaId;

        }

  

        private void AssignarIdProjecte(int idProjecte)

        {

            if (idProjecte <= 0)

            {

                throw new ArgumentOutOfRangeException(nameof(idProjecte), "L'identificador de projecte ha de ser superior a '0'");

            }

            this._idProjecte = idProjecte;

        }

        public void AssignarNomColumna(string nomColumna)   // Permet canviar el nom de la columna sense canviar el seu ID; el nom no pot quedar buit

        {

            if (string.IsNullOrWhiteSpace(nomColumna))

            {

                throw new ArgumentException("El nom de la columna no pot quedar buit", nameof(nomColumna));

            }

            this._nomColumna = nomColumna;

        }

    }

}
```


### Fitxer: /src/app/ProjecteKanban/ProjecteKanban/Classes/Projecte.cs

```csharp
using System;

using System.Collections.Generic;

using System.Linq;

using System.Text;

using System.Threading.Tasks;

  

namespace ProjecteKanban.Classes

{

    internal class Projecte

    {

        // CAMPS PRIVATS

        private int _projecteId;

        private int _idResponsable;

        private string _nomProjecte;

        private string _descripcio;

        private DateTime _dataCreacio;

        private Nullable<DateTime> _dataFinalitzacio;

  

        // PROPIETATS

        public int ProjecteId

        {

            get { return _projecteId; }

        }

        public int IdResponsable

        {

            get { return _idResponsable; }

        }

  

        public string NomProjecte

        {

            get { return _nomProjecte; }

        }

  

        public string Descripcio

        {

            get { return _descripcio; }

        }

  

        public DateTime DataCreacio

        {

            get { return _dataCreacio; }

        }

  

        public Nullable<DateTime> DataFinalitzacio

        {

            get { return _dataFinalitzacio; }

        }

  

        // CONSTRUCTORS

        public Projecte (int idProjecte, int idResponsable, string nomProjecte, DateTime dataCreacio)

        {

            AssignarProjecteId(idProjecte);

            AssignarIdResponsable(idResponsable);

            AssignarNomProjecte(nomProjecte);

            this._dataCreacio = dataCreacio;

        }

  

        // MÈTODES DE LA CLASSE

        private void AssignarProjecteId(int projecteId) // Els identificadors del projecte i del responsable han de ser positius

        {

            if (projecteId <= 0)

            {

                throw new ArgumentOutOfRangeException(nameof(projecteId), "L'identificador de projecte ha de ser superior a '0'");

            }

            this._projecteId = projecteId;

        }

  

        private void AssignarIdResponsable(int idResponsable)

        {

            if (idResponsable <= 0)

            {

                throw new ArgumentOutOfRangeException(nameof(idResponsable), "L'identificador de responsable ha de ser superior a '0'");

            }

            this._idResponsable = idResponsable;

        }

  

        public void AssignarNomProjecte(string nomProjecte) // El nom és obligatori i es guarda sense espais als extrems amb 'Trim()'

        {

            if (string.IsNullOrWhiteSpace(nomProjecte))

            {

                throw new ArgumentException("El nom del projecte no pot quedar buit", nameof(nomProjecte));

            }

            this._nomProjecte = nomProjecte.Trim();

        }  

        public void AssignarDescripcio(string descripcio) // La descripció és opcional: un text buit o només amb espais eliminarà la descripció que hi havia

        {

            if (string.IsNullOrWhiteSpace(descripcio))

            {

                _descripcio = null;

            }

            else

            {

                this._descripcio = descripcio.Trim();

            }

        }

    }

}
```

### Fitxer: /src/app/ProjecteKanban/ProjecteKanban/Classes/Tasca.cs

```csharp
using System;

using System.CodeDom;

using System.Collections.Generic;

using System.Linq;

using System.Text;

using System.Threading.Tasks;

  

namespace ProjecteKanban.Classes

{

    enum PrioritatTasca

    {

        Baixa,

        Mitjana,

        Alta

    };

  

    internal class Tasca

    {

        // CAMPS PRIVATS

  

        private int _tascaId;

        private int _idColumna;

        private int _idUsuari;

        private string _nomTasca;

        private string _descripcio;

        private DateTime _dataCreacio;

        private DateTime _dataPrevistaFinalitzacio;

        private PrioritatTasca _prioritat;

        // PROPIETATS

        public int TascaId

        {

            get { return _tascaId; }

        }

  

        public int IdColumn

        {

            get { return _idColumna; }

        }

  

        public int IdUsuari

        {

            get { return _idUsuari; }

        }

  

        public string NomTasca

        {

            get { return _nomTasca; }

        }

  

        public string Descripcio

        {

            get { return _descripcio; }

        }

  

        public DateTime DataCreacio

        {

            get { return _dataCreacio; }

        }

  

        public DateTime DataPrevistaFinalitzacio

        {

            get { return _dataPrevistaFinalitzacio; }

        }

        public PrioritatTasca Prioritat

        {

            get { return _prioritat; }

        }  

  

        // CONSTRUCTORS

        public Tasca (int tascaId, string descripcio, DateTime dataCreacio, DateTime novaDataFinalitzacio, string nomTasca, int idColumna, int idResponsable)

        {

            if (tascaId <= 0)

            {

                throw new ArgumentOutOfRangeException(nameof(tascaId), "L’identificador de la tasca ha de ser superior a zero.");

            }

            this._tascaId = tascaId;

            AssignarDescripcio(descripcio);

            this._prioritat = PrioritatTasca.Mitjana;

            this._dataCreacio = dataCreacio;                            // Cal guardar la data de creació abans de validar la data prevista

            AssignarDataPrevistaFinalitzacio(novaDataFinalitzacio);

            AssignarNomTasca(nomTasca);

            AssignarColumna(idColumna);

            AssignarResponsableTasca(idResponsable);

        }

  

        // MÈTODES DE LA CLASSE        

        public void AssignarDescripcio(string novaDescripcio)   // La descripció és obligatòria. Rebutgem el text null, buit o que contingui només espais

        {

            if (string.IsNullOrWhiteSpace(novaDescripcio))

            {

                throw new ArgumentException("La descripció no pot queda buida", nameof(novaDescripcio));

            }

            this._descripcio = novaDescripcio;

        }

        public void AssignarPrioritatTasca(PrioritatTasca novaPrioritat)    // Rebutgem valors que no corresponen a cap prioritat definida

        {

            if(!Enum.IsDefined(typeof(PrioritatTasca), novaPrioritat))

            {

                throw new ArgumentOutOfRangeException(nameof(novaPrioritat), "La prioritat no és vàlida");

            }

            this._prioritat = novaPrioritat;

        }

        public void AssignarDataPrevistaFinalitzacio(DateTime novaDataPrevista) // Comparem només les dates: la previsió pot ser el mateix dia de creació, però no abans

        {

            if(novaDataPrevista.Date < _dataCreacio.Date)

            {

                throw new ArgumentOutOfRangeException(nameof(novaDataPrevista), "La data prevista no pot ser anterior a la data de creació");

            }

            this._dataPrevistaFinalitzacio = novaDataPrevista.Date;

        }

  

        public void AssignarNomTasca(string nouNomTasca)

        {

            if (string.IsNullOrWhiteSpace(nouNomTasca))

            {

                throw new ArgumentException("El nom de la tasca no pot quedar buit", nameof(nouNomTasca));

            }

            this._nomTasca = nouNomTasca.Trim();

        }

        public void AssignarColumna(int idColumna) // Comprovem que l'ID sigui positiu, no que la columna existeixi (L'API comprovarà que la columna existeix i pertany al projecte)

        {

            if (idColumna <= 0)

            {

                throw new ArgumentOutOfRangeException(nameof(idColumna), "L'identificador de la columna ha de ser superior a '0'");

            }

            this._idColumna = idColumna;

        }

  

        public void AssignarResponsableTasca(int idResponsable)

        {

            if(idResponsable <= 0)

            {

                throw new ArgumentOutOfRangeException(nameof(idResponsable), "L'identificador d'usuari ha de ser superior a '0'");

            }

            this._idUsuari = idResponsable;

        }

    }    

}
```



### Fitxer: /src/app/ProjecteKanban/ProjecteKanban/Classes/Usuari.cs

```csharp
using System;

using System.Collections.Generic;

using System.Linq;

using System.Text;

using System.Threading.Tasks;

  

namespace ProjecteKanban.Classes

{

    internal class Usuari

    {

        // CAMPS PRIVATS

        private int _usuariId;

        private string _nomUsuari;

  

        // PROPIETATS

        public int UsuariId

        {

            get { return _usuariId; }

        }

  

        public string NomUsuari

        {

            get { return _nomUsuari; }

        }              

  

        // CONSTRUCTORS

        public Usuari (int usuariId, string nomUsuari)

        {

            AssignarUsuariId(usuariId);

            AssignarNomUsuari(nomUsuari);

  

        }

  

        // MÈTODES DE LA CLASSE        

        private void AssignarUsuariId(int usuariId) // Validem i guardem un ID positiu en crear l'usuari

        {

            if (usuariId <= 0)

            {

                throw new ArgumentOutOfRangeException(nameof(usuariId), "L'identificador d'usuari ha de ser superior a '0'");

            }

            this._usuariId = usuariId;

        }

        public void AssignarNomUsuari(string nomUsuari) // El nom no pot quedar buit i es guarda sense espais als extrems amb 'Trim()'

        {

            if (string.IsNullOrWhiteSpace(nomUsuari))

            {

                throw new ArgumentException("El nom de l'usuari no pot quedar buit", nameof(nomUsuari));

            }

            this._nomUsuari = nomUsuari.Trim();

        }        

    }

}
```  



## Diagrama de classes i disseny de la Base de Dades:

Taula d'entitats i atributs que té la Base de Dades:

| **Usuari**  | **Projecte**   | **Columna**    | **Tasca**                | **ProjecteUsuari**     |
| ----------- | -------------- | -------------- | ------------------------ | ---------------------- |
| userId (PK) | projectId (PK) | columnId (PK)  | tascaId (PK)             | userId, projectId (PK) |
| nomUser     | idUser (FK)    | idProject (FK) | idColumn (FK)            |                        |
| password    | nomProj        | nomColumn      | idUser (FK)              |                        |
|             | dataCreacio    |                | nomTasca                 |                        |
|             | dataFinal      |                | descripcio               |                        |
|             | descripcio     |                | dataCreacio              |                        |
|             |                |                | dataPrevistaFinalitzacio |                        |
|             |                |                | dataRealFinalitzacio     |                        |
|             |                |                | dataMod                  |                        |
|             |                |                | prioritat                |                        |

Diagrama de classes UML:

![Diagrama Classes UML](/documentacio/imatges/BBDD/diagramaClassesUML.png)

Esquema ER fet amb Workbench:

![Esquema ER](/documentacio/imatges/BBDD/EsquemaER_BDD.png)


## Disseny interfície:

Prototip de la interficie:

![esborrany](/documentacio/imatges/1rEsborrany.png)

Disseny de la interficie a Visual Studio en WPF:

![InterficieWPF](/documentacio/imatges/Interficie/capturaEsborranyInterficie.png)

## Ús de IA

Hem utilitzat IA per fer l'esquelet de l'XML del projecte. Tota la resta ha estat fet per nosaltres, inclosos els codis C#, la base de dades i els arxius markdown per documentar.