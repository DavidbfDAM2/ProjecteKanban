# API Projecte Kanban

API REST en ASP.NET Core (.NET 10) connectada a la base de dades MySQL de alwaysdata (`kanban_idi`).

## Requisits

- .NET 10 SDK

## Configuració

La configuració de la base de dades (host, port, nom i usuari) és a `appsettings.json`.
La contrasenya es guarda fora del repositori amb **User Secrets**:

```bash
dotnet user-secrets set "Database:Password" "la_teva_contrasenya" --project API/KanbanApi.csproj
```

En producció es pot passar amb la variable d'entorn `Database__Password`.

## Crear les taules

```bash
dotnet run --project API -- init-db
```

Executa `API/database/init.sql` sobre `kanban_idi` (només crea les taules si no existeixen).

## Executar l'API

```bash
dotnet run --project API
```

- Salut i connexió a la BBDD: `GET http://localhost:5111/api/health`
- OpenAPI (desenvolupament): `http://localhost:5111/openapi/v1.json`
