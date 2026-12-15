using KanbanApi.Data;

namespace KanbanApi.Endpoints;

public static class HealthEndpoints
{
    public static IEndpointRouteBuilder MapHealthEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/health", async (DbConnectionFactory factory, CancellationToken cancellationToken) =>
        {
            try
            {
                await using var connection = await factory.OpenConnectionAsync(cancellationToken);
                await using var cmd = connection.CreateCommand();
                cmd.CommandText = "SELECT DATABASE(), VERSION()";
                await using var reader = await cmd.ExecuteReaderAsync(cancellationToken);
                await reader.ReadAsync(cancellationToken);

                return Results.Ok(new
                {
                    status = "ok",
                    database = reader.GetString(0),
                    version = reader.GetString(1),
                    timestamp = DateTime.UtcNow
                });
            }
            catch (Exception ex)
            {
                return Results.Json(new
                {
                    status = "error",
                    message = ex.Message,
                    timestamp = DateTime.UtcNow
                }, statusCode: StatusCodes.Status503ServiceUnavailable);
            }
        })
        .WithName("GetHealth");

        return app;
    }
}
