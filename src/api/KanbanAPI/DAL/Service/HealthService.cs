using KanbanAPI.DAL.Model;
using KanbanAPI.DAL.Persistence;
using MySqlConnector;

namespace KanbanAPI.DAL.Service
{
    public class HealthService
    {
        /// <summary>
        /// Comprova la connexio amb la base de dades.
        /// </summary>
        public HealthStatus Check()
        {
            using (var ctx = DbContext.GetInstance())
            {
                using (var command = new MySqlCommand("SELECT DATABASE(), VERSION()", ctx))
                using (var reader = command.ExecuteReader())
                {
                    reader.Read();

                    return new HealthStatus
                    {
                        Status = "ok",
                        Database = reader.GetString(0),
                        Version = reader.GetString(1),
                        Timestamp = DateTime.UtcNow
                    };
                }
            }
        }
    }
}
