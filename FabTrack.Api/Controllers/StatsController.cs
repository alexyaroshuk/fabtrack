using FabTrack.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FabTrack.Api.Controllers;

[ApiController]
[Route("api/[controller]")]   // -> /api/stats
public class StatsController : ControllerBase
{
    private readonly AppDbContext _db;
    public StatsController(AppDbContext db) => _db = db;

    // GET /api/stats/summary  — aggregated counts for the dashboard (server-side GroupBy).
    [HttpGet("summary")]
    public async Task<IActionResult> Summary()
    {
        var defectsByType = await _db.Defects
            .GroupBy(d => d.Type)
            .Select(g => new { key = g.Key, count = g.Count() })
            .ToListAsync();

        var defectsBySeverity = await _db.Defects
            .GroupBy(d => d.Severity)
            .Select(g => new { key = g.Key, count = g.Count() })
            .ToListAsync();

        var wafersByStatus = await _db.Wafers
            .GroupBy(w => w.Status)
            .Select(g => new { key = g.Key, count = g.Count() })
            .ToListAsync();

        return Ok(new
        {
            totalWafers = await _db.Wafers.CountAsync(),
            totalDefects = await _db.Defects.CountAsync(),
            defectsByType = defectsByType.ToDictionary(x => x.key, x => x.count),
            defectsBySeverity = defectsBySeverity.ToDictionary(x => x.key.ToString(), x => x.count),
            wafersByStatus = wafersByStatus.ToDictionary(x => x.key, x => x.count)
        });
    }
}
