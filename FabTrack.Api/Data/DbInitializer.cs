using FabTrack.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace FabTrack.Api.Data;

// Seeds fake-but-realistic data so the app isn't empty on first run. Idempotent.
public static class DbInitializer
{
    public static void Seed(AppDbContext db)
    {
        db.Database.Migrate();          // apply any pending migrations (creates the DB if needed)
        if (db.Wafers.Any()) return;    // already seeded

        var rng = new Random(42);   // fixed seed -> reproducible demo data
        string[] statuses = { "InProgress", "Passed", "Scrapped" };
        string[] defectTypes = { "Particle", "Scratch", "Pattern", "Contamination", "Edge", "Other" };

        var wafers = new List<Wafer>();
        for (int i = 1; i <= 10; i++)
        {
            wafers.Add(new Wafer
            {
                SerialNumber = $"WF-{1000 + i}",
                LotNumber = $"LOT-{2026}-{rng.Next(1, 40):D3}",
                ProductionDate = DateTime.UtcNow.AddDays(-rng.Next(1, 30)),
                Status = statuses[rng.Next(statuses.Length)]
            });
        }
        db.Wafers.AddRange(wafers);
        db.SaveChanges();   // assigns wafer Ids

        // ~30 defects spread across the wafers.
        var defects = new List<Defect>();
        for (int i = 0; i < 30; i++)
        {
            var wafer = wafers[rng.Next(wafers.Count)];
            defects.Add(new Defect
            {
                WaferId = wafer.Id,
                Type = defectTypes[rng.Next(defectTypes.Length)],
                Severity = rng.Next(1, 6),
                LocationX = Math.Round(rng.NextDouble() * 300, 2),
                LocationY = Math.Round(rng.NextDouble() * 300, 2),
                Notes = rng.Next(2) == 0 ? "Flagged by inline inspection" : null,
                LoggedAt = DateTime.UtcNow.AddHours(-rng.Next(1, 240))
            });
        }
        db.Defects.AddRange(defects);
        db.SaveChanges();
    }
}
