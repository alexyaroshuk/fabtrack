using FabTrack.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace FabTrack.Api.Data;

// The database. Each DbSet becomes one table. EF Core reads this to build the schema.
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Wafer> Wafers => Set<Wafer>();
    public DbSet<Defect> Defects => Set<Defect>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Deleting a wafer removes its defects too.
        modelBuilder.Entity<Wafer>()
            .HasMany(w => w.Defects)
            .WithOne()
            .HasForeignKey(d => d.WaferId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
