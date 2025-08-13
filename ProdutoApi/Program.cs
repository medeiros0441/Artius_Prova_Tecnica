using Microsoft.EntityFrameworkCore;
using ProdutoApi.Data;
using ProdutoApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Logging para debug
builder.Logging.ClearProviders();
builder.Logging.AddConsole();

// Adiciona o EF SQLite
builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlite("Data Source=/app/Data/ProdutosDB.db"));

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
        policy.WithOrigins("http://localhost:3000")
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
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate(); // Aplica todas as migrations automaticamente
}

app.Run();
