namespace KanbanAPI.DAL.Model
{
    public class HealthStatus
    {
        public string Status { get; set; } = string.Empty;
        public string Database { get; set; } = string.Empty;
        public string Version { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; }
    }
}
