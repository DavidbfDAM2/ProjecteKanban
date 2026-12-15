# API Projecte Kanban

API REST en ASP.NET Core (.NET 10) connectada a la base de dades MySQL de alwaysdata (`kanban_idi`).

## Estructura

```text
src/api/
├── ProjecteKanbanAPI.sln
├── database/
│   └── init.sql
└── KanbanAPI/
    ├── Controllers/            # controladors de l'API
    ├── DAL/
    │   ├── Model/              # models de dades
    │   ├── Persistence/        # DbContext i inicialitzador de la BBDD
    │   └── Service/            # lògica d'accés a dades
    ├── Program.cs
    ├── Startup.cs
    ├── appsettings.json
    └── appsettings.Development.json
```

## Requisits

- .NET 10 SDK

## Configuració

La cadena de connexió (`ConnectionStrings:MySQL`) és a `appsettings.json` sense contrasenya.
En desenvolupament la contrasenya es guarda fora del repositori amb **User Secrets**:

```bash
dotnet user-secrets set "ConnectionStrings:MySQL" "Server=mysql-kanban.alwaysdata.net;Port=3306;Database=kanban_idi;User ID=kanban;Password=la_teva_contrasenya;" --project src/api/KanbanAPI/KanbanAPI.csproj
```

En producció es pot passar amb la variable d'entorn `ConnectionStrings__MySQL`.

## Crear les taules

```bash
dotnet run --project src/api/KanbanAPI -- init-db
```

Executa `src/api/database/init.sql` sobre `kanban_idi` (només crea les taules si no existeixen).

## Executar l'API

```bash
dotnet run --project src/api/KanbanAPI
```

- Salut i connexió a la BBDD: `GET http://localhost:5111/api/health`
- Swagger UI (desenvolupament): `http://localhost:5111/swagger`
