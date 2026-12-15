using System.IO;
using MySqlConnector;

namespace KanbanAPI.DAL.Persistence
{
    public static class DatabaseInitializer
    {
        public static int Run()
        {
            var scriptPath = Path.Combine(AppContext.BaseDirectory, "database", "init.sql");
            if (!File.Exists(scriptPath))
            {
                Console.Error.WriteLine($"No s'ha trobat el script SQL a '{scriptPath}'.");
                return 1;
            }

            var sql = File.ReadAllText(scriptPath);

            try
            {
                using (var ctx = DbContext.GetInstance())
                {
                    using (var versionCommand = new MySqlCommand("SELECT DATABASE(), VERSION()", ctx))
                    using (var reader = versionCommand.ExecuteReader())
                    {
                        if (reader.Read())
                        {
                            Console.WriteLine($"Connectat a la base de dades '{reader.GetString(0)}' (MySQL {reader.GetString(1)}).");
                        }
                    }

                    using (var command = new MySqlCommand(sql, ctx))
                    {
                        command.ExecuteNonQuery();
                    }

                    var tables = new List<string>();
                    using (var tablesCommand = new MySqlCommand("SHOW TABLES", ctx))
                    using (var reader = tablesCommand.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            tables.Add(reader.GetString(0));
                        }
                    }

                    Console.WriteLine("Script 'init.sql' executat correctament.");
                    Console.WriteLine("Taules a la base de dades: " + string.Join(", ", tables));
                }

                return 0;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine($"Error en inicialitzar la base de dades: {ex.Message}");
                return 1;
            }
        }
    }
}
