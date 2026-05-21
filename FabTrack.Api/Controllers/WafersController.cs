using FabTrack.Api.Data;
using FabTrack.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FabTrack.Api.Controllers;

[ApiController]
[Route("api/[controller]")]   // -> /api/wafers
public class WafersController : ControllerBase
{
    private readonly AppDbContext _db;
    public WafersController(AppDbContext db) => _db = db;   // DI hands us the DB

    // GET /api/wafers
    [HttpGet]
    public async Task<IActionResult> GetAll() =>
        Ok(await _db.Wafers.Include(w => w.Defects).ToListAsync());

    // GET /api/wafers/5
    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        var wafer = await _db.Wafers.Include(w => w.Defects)
            .FirstOrDefaultAsync(w => w.Id == id);
        return wafer is null ? NotFound() : Ok(wafer);
    }

    // POST /api/wafers
    [HttpPost]
    public async Task<IActionResult> Create(Wafer wafer)
    {
        _db.Wafers.Add(wafer);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = wafer.Id }, wafer);
    }

    // PUT /api/wafers/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Wafer wafer)
    {
        if (id != wafer.Id) return BadRequest("Route id and body id differ.");
        if (!await _db.Wafers.AnyAsync(w => w.Id == id)) return NotFound();
        _db.Entry(wafer).State = EntityState.Modified;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE /api/wafers/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var wafer = await _db.Wafers.FindAsync(id);
        if (wafer is null) return NotFound();
        _db.Wafers.Remove(wafer);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
