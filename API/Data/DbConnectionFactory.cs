using MySqlConnector;

namespace KanbanApi.Data;

public sealed class DbConnectionFactory
{
    private readonly string _connectionString;

    public DbConnectionFactory(IConfiguration configuration)
    {
        var section = configuration.GetSection("Database");

        var builder = new MySqlConnectionStringBuilder
        {
            Server = section["Host"] ?? throw new InvalidOperationException("Falta 'Database:Host' a la configuració."),
            Port = uint.TryParse(section["Port"], out var port) ? port : 3306,
            Database = section["Name"] ?? throw new InvalidOperationException("Falta 'Database:Name' a la configuració."),
            UserID = section["User"] ?? throw new InvalidOperationException("Falta 'Database:User' a la configuració."),
            Password = configuration["Database:Password"]
                ?? throw new InvalidOperationException("Falta 'Database:Password'. En desenvolupament, defineix-la amb 'dotnet user-secrets set \"Database:Password\" \"...\"'."),
            SslMode = MySqlSslMode.Preferred,
            AllowUserVariables = true,
            ConnectionTimeout = 10
        };

        _connectionString = builder.ConnectionString;
    }

    public async Task<MySqlConnection> OpenConnectionAsync(CancellationToken cancellationToken = default)
    {
        var connection = new MySqlConnection(_connectionString);
        await connection.OpenAsync(cancellationToken);
        return connection;
    }
}
