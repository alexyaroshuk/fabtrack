using FabTrack.Api.Data;
using FabTrack.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FabTrack.Api.Controllers;

[ApiController]
[Route("api/[controller]")]   // -> /api/defects
public class DefectsController : ControllerBase
{
    private readonly AppDbContext _db;
    public DefectsController(AppDbContext db) => _db = db;

    // GET /api/defects?type=Scratch&minSeverity=3&waferId=1
    [HttpGet]
    public async Task<IActionResult> GetAll(string? type, int? minSeverity, int? waferId)
    {
        var query = _db.Defects.AsQueryable();
        if (!string.IsNullOrWhiteSpace(type))
            query = query.Where(d => d.Type == type);
        if (minSeverity is int min)
            query = query.Where(d => d.Severity >= min);
        if (waferId is int wid)
            query = query.Where(d => d.WaferId == wid);
        return Ok(await query.ToListAsync());
    }

    // GET /api/defects/5
    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        var defect = await _db.Defects.FindAsync(id);
        return defect is null ? NotFound() : Ok(defect);
    }

    // POST /api/defects
    [HttpPost]
    public async Task<IActionResult> Create(Defect defect)
    {
        if (!await _db.Wafers.AnyAsync(w => w.Id == defect.WaferId))
            return BadRequest($"No wafer with id {defect.WaferId}.");
        _db.Defects.Add(defect);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = defect.Id }, defect);
    }

    // PUT /api/defects/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Defect defect)
    {
        if (id != defect.Id) return BadRequest("Route id and body id differ.");
        if (!await _db.Defects.AnyAsync(d => d.Id == id)) return NotFound();
        _db.Entry(defect).State = EntityState.Modified;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE /api/defects/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var defect = await _db.Defects.FindAsync(id);
        if (defect is null) return NotFound();
        _db.Defects.Remove(defect);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
