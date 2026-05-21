namespace FabTrack.Api.Models;

// App user. Created now for the future JWT-auth stretch goal; unused by core CRUD.
public class User
{
    public int Id { get; set; }
    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public string Role { get; set; } = "Engineer";
}
