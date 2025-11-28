using E_Commerce_Website.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllersWithViews();

// ? Add DbContext
builder.Services.AddDbContext<myContext>(
    options => options.UseSqlServer(builder.Configuration.GetConnectionString("dbcs"))
);

// ? Add required memory cache before session
builder.Services.AddDistributedMemoryCache();

// ? Add session service
builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromMinutes(10);
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles(); // ? required for CSS/JS/images

app.UseRouting();

// ? Must come before Authorization
app.UseSession();

app.UseAuthorization();

// ? Routing
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Customer}/{action=Index}/{id?}"
);

app.Run();
