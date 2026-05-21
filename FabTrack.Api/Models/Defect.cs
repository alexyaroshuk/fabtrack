namespace FabTrack.Api.Models;

// A single flaw found on a wafer. Belongs to one Wafer via WaferId.
public class Defect
{
    public int Id { get; set; }
    public int WaferId { get; set; }                 // FK -> Wafer
    public string Type { get; set; } = "Other";       // Particle | Scratch | Pattern | Edge | Other
    public int Severity { get; set; }                 // 1 (minor) - 5 (critical)
    public double LocationX { get; set; }
    public double LocationY { get; set; }
    public string? Notes { get; set; }
    public DateTime LoggedAt { get; set; } = DateTime.UtcNow;
}
