namespace FabTrack.Api.Models;

// A silicon wafer moving through the photolithography line. Has many Defects.
public class Wafer
{
    public int Id { get; set; }
    public string SerialNumber { get; set; } = "";
    public string LotNumber { get; set; } = "";
    public DateTime ProductionDate { get; set; }
    public string Status { get; set; } = "InProgress";   // InProgress | Passed | Scrapped
    public List<Defect> Defects { get; set; } = new();
}
