import Job from "../models/Job.js";

export async function saveJobs(jobs) {
  try {
    for (let job of jobs) {
      await Job.updateOne(
        {
          title: job.title || "",
          company_name: job.company_name || "",
          location: job.location || "",
        },
        {
          $set: {
            via: job.via || null,
            description: job.description || null,
            salary: job.detected_extensions?.salary || null,
            apply_link: job.apply_options?.[0]?.link || null,
            posted_at: job.detected_extensions?.posted_at || null,
          },
        },
        { upsert: true }
      );
    }
    console.log("✅ Jobs saved to MongoDB");
  } catch (err) {
    console.error("❌ Error saving jobs:", err);
  }
}
