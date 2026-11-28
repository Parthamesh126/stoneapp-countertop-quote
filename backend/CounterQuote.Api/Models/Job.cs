using System.ComponentModel.DataAnnotations;

namespace CounterQuote.Api.Models;

public class Job
{
    public int Id { get; set; }

    [Required]
    public string CustomerName { get; set; } = "";

    public string Material { get; set; } = "";

    // JSON-serialized countertop configuration. Null means the job has not been designed yet.
    public string? CountertopConfigJson { get; set; }

    public DateTime CreatedDate { get; set; }
}
