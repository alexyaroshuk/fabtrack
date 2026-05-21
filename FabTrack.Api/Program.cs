using FabTrack.Api.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// --- Services (DI container) ---

// EF Core + SQLite. The DB is a single file: fabtrack.db
builder.Services.AddDbContext<AppDbContext>(o =>
    o.UseSqlite("Data Source=fabtrack.db"));

builder.Services.AddControllers();

// Swagger: interactive test page for the API at /swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS: let the Angular dev server (localhost:4200) call this API from the browser.
const string FrontendCors = "frontend";
builder.Services.AddCors(o => o.AddPolicy(FrontendCors, p =>
    p.WithOrigins("http://localhost:4200")
     .AllowAnyHeader()
     .AllowAnyMethod()));

var app = builder.Build();

// --- Seed the database on startup ---
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    DbInitializer.Seed(db);
}

// --- HTTP pipeline ---
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Note: HTTPS redirection intentionally omitted so the Angular dev server can call
// the plain-http endpoint without a trusted dev certificate.

app.UseCors(FrontendCors);
app.UseAuthorization();
app.MapControllers();

app.Run();
