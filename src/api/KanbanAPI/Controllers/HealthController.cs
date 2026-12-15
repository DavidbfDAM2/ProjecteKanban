using KanbanAPI.DAL.Service;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;

namespace KanbanAPI.Controllers
{
    [EnableCors]
    [Route("api/health")]
    [ApiController]
    public class HealthController : ControllerBase
    {
        // GET: api/health
        [HttpGet]
        public IActionResult Get()
        {
            try
            {
                var healthService = new HealthService();
                return Ok(healthService.Check());
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status503ServiceUnavailable, new
                {
                    status = "error",
                    message = ex.Message,
                    timestamp = DateTime.UtcNow
                });
            }
        }
    }
}
