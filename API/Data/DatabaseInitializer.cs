namespace KanbanApi.Data;

public static class DatabaseInitializer
{
    public static async Task<int> RunAsync(DbConnectionFactory factory)
    {
        var scriptPath = Path.Combine(AppContext.BaseDirectory, "database", "init.sql");
        if (!File.Exists(scriptPath))
        {
            Console.Error.WriteLine($"No s'ha trobat el script SQL a '{scriptPath}'.");
            return 1;
        }

        var sql = await File.ReadAllTextAsync(scriptPath);

        try
        {
            await using var connection = await factory.OpenConnectionAsync();

            await using (var versionCmd = connection.CreateCommand())
            {
                versionCmd.CommandText = "SELECT DATABASE(), VERSION()";
                await using var reader = await versionCmd.ExecuteReaderAsync();
                if (await reader.ReadAsync())
                {
                    Console.WriteLine($"Connectat a la base de dades '{reader.GetString(0)}' (MySQL {reader.GetString(1)}).");
                }
            }

            await using var cmd = connection.CreateCommand();
            cmd.CommandText = sql;
            await cmd.ExecuteNonQueryAsync();

            await using var tablesCmd = connection.CreateCommand();
            tablesCmd.CommandText = "SHOW TABLES";
            var tables = new List<string>();
            await using (var reader = await tablesCmd.ExecuteReaderAsync())
            {
                while (await reader.ReadAsync())
                {
                    tables.Add(reader.GetString(0));
                }
            }

            Console.WriteLine("Script 'init.sql' executat correctament.");
            Console.WriteLine("Taules a la base de dades: " + string.Join(", ", tables));
            return 0;
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine($"Error en inicialitzar la base de dades: {ex.Message}");
            return 1;
        }
    }
}
