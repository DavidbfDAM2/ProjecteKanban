using System.IO;
using System.Reflection;
using Microsoft.Extensions.Configuration;
using MySqlConnector;

namespace KanbanAPI.DAL.Persistence
{
    public class DbContext
    {
        public static MySqlConnection GetInstance()
        {
            var configuration = GetConfiguration();

            // Obtenim la cadena de connexio del fitxer de configuracio
            string? connectionString = configuration.GetSection("ConnectionStrings").GetSection("MySQL").Value;

            if (string.IsNullOrWhiteSpace(connectionString))
            {
                throw new InvalidOperationException("Falta la cadena de connexio 'ConnectionStrings:MySQL' a la configuracio.");
            }

            var db = new MySqlConnection(connectionString);

            db.Open();

            return db;
        }

        /// <summary>
        /// Per agafar les dades del fitxer de configuracio appsettings.json,
        /// User Secrets i variables d'entorn.
        /// </summary>
        private static IConfiguration GetConfiguration()
        {
            var environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Production";

            var builder = new ConfigurationBuilder()
                .SetBasePath(Directory.GetCurrentDirectory())
                .AddJsonFile("appsettings.json", optional: true, reloadOnChange: true)
                .AddJsonFile($"appsettings.{environment}.json", optional: true, reloadOnChange: true)
                .AddUserSecrets(Assembly.GetExecutingAssembly(), optional: true)
                .AddEnvironmentVariables();

            return builder.Build();
        }
    }
}
