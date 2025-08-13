using Microsoft.EntityFrameworkCore;
using ProdutoApi.Data;
using ProdutoApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Logging
builder.Logging.ClearProviders();
builder.Logging.AddConsole();

// Pega variáveis de ambiente
var databasePath = Environment.GetEnvironmentVariable("DATABASE_PATH") ?? "/app/Data/ProdutosDB.db";
Console.WriteLine($"[DEBUG] DATABASE_PATH = {databasePath}");

builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlite($"Data Source={databasePath}"));

var corsOrigin = Environment.GetEnvironmentVariable("CORS_ORIGIN") ?? "http://localhost:3000";
Console.WriteLine($"[DEBUG] CORS_ORIGIN = {corsOrigin}");

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
        policy.WithOrigins(corsOrigin)
              .AllowAnyHeader()
              .AllowAnyMethod());
});

// Injeta o serviço
builder.Services.AddScoped<ProdutoService>();

// Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// CORS
app.UseCors("AllowReact");

// Swagger
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Produto API V1");
});

//app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

// Aplica migrations automaticamente
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();
}

// Porta do Render
var port = Environment.GetEnvironmentVariable("PORT") ?? "8080";
Console.WriteLine($"[DEBUG] PORT = {port}");
app.Urls.Add($"http://*:{port}");

Console.WriteLine("[DEBUG] Aplicação iniciando...");
app.Run();
