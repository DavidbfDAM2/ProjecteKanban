using KanbanApi.Data;
using KanbanApi.Endpoints;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddSingleton<DbConnectionFactory>();

var app = builder.Build();

if (args.Length > 0 && args[0].Equals("init-db", StringComparison.OrdinalIgnoreCase))
{
    var factory = app.Services.GetRequiredService<DbConnectionFactory>();
    Environment.ExitCode = await DatabaseInitializer.RunAsync(factory);
    return;
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapHealthEndpoints();

app.Run();
