using CounterQuote.Api.Controllers;
using CounterQuote.Api.Data;
using CounterQuote.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace CounterQuote.Api.Tests;

public class JobsControllerTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Data Source=:memory:");

    public JobsControllerTests()
    {
        _connection.Open();
        using AppDbContext db = CreateDb();
        db.Database.Migrate();
    }

    [Fact]
    public async Task Updating_a_job_persists_its_countertop_configuration()
    {
        using (AppDbContext db = CreateDb())
        {
            db.Jobs.Add(new Job { CustomerName = "Rivera", Material = "Quartz", CreatedDate = DateTime.UtcNow });
            await db.SaveChangesAsync();
            Job job = await db.Jobs.SingleAsync();

            await new JobsController(db).Update(job.Id, new Job
            {
                CustomerName = job.CustomerName,
                Material = job.Material,
                CountertopConfigJson = "{\"shape\":\"rectangle\",\"widthIn\":96}"
            });
        }

        using AppDbContext readDb = CreateDb();
        Job saved = await readDb.Jobs.SingleAsync();
        Assert.Equal("{\"shape\":\"rectangle\",\"widthIn\":96}", saved.CountertopConfigJson);
    }


    [Fact]
    public async Task Get_job_returns_its_saved_countertop_configuration()
    {
        int id;
        using (AppDbContext db = CreateDb())
        {
            db.Jobs.Add(new Job
            {
                CustomerName = "Rivera",
                Material = "Quartz",
                CountertopConfigJson = "{\"shape\":\"u-shape\",\"sinkCount\":2}"
            });
            await db.SaveChangesAsync();
            id = await db.Jobs.Select(job => job.Id).SingleAsync();
        }

        using AppDbContext readDb = CreateDb();
        ActionResult<Job> response = await new JobsController(readDb).Get(id);
        Job returned = Assert.IsType<Job>(response.Value);
        Assert.Equal("{\"shape\":\"u-shape\",\"sinkCount\":2}", returned.CountertopConfigJson);
    }

    [Fact]
    public async Task Get_unknown_job_returns_not_found()
    {
        using AppDbContext db = CreateDb();
        ActionResult<Job> response = await new JobsController(db).Get(999);
        Assert.IsType<NotFoundResult>(response.Result);
    }

    [Fact]
    public async Task Update_unknown_job_returns_not_found()
    {
        using AppDbContext db = CreateDb();
        ActionResult<Job> response = await new JobsController(db).Update(999, new Job { CustomerName = "Missing" });
        Assert.IsType<NotFoundResult>(response.Result);
    }

    public void Dispose() => _connection.Dispose();

    private AppDbContext CreateDb() => new(new DbContextOptionsBuilder<AppDbContext>().UseSqlite(_connection).Options);

    [Fact]
    public async Task Created_job_can_be_read_back()
    {
        using (AppDbContext db = CreateDb())
            await new JobsController(db).Create(new Job { CustomerName = "Rivera", Material = "Quartz" });

        using AppDbContext readDb = CreateDb();
        Job job = Assert.Single(await new JobsController(readDb).GetAll());
        Assert.Equal("Rivera", job.CustomerName);
        Assert.Equal("Quartz", job.Material);
    }

    [Fact]
    public async Task Updating_a_job_saves_the_changes_and_keeps_its_created_date()
    {
        using AppDbContext db = CreateDb();
        db.Jobs.Add(new Job { CustomerName = "Rivera", Material = "Quartz", CreatedDate = new DateTime(2026, 1, 2) });
        db.SaveChanges();
        int id = db.Jobs.Single().Id;

        await new JobsController(db).Update(id, new Job { CustomerName = "Rivera", Material = "Marble" });

        using AppDbContext readDb = CreateDb();
        Job job = readDb.Jobs.Single();
        Assert.Equal("Marble", job.Material);
        Assert.Equal(new DateTime(2026, 1, 2), job.CreatedDate);
    }
}
