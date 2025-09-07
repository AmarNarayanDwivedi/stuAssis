import cron from "node-cron";
import User from "../models/UserModel.js";
import { sendEmail } from "../utils/sendEmail.js";
import { searchJobs } from "../services/jobService.js"; // your SerpApi job fetcher

// Run every day at 9 AM
cron.schedule("0 9 * * *", async () => {
  console.log("⏰ Running Daily Digest Job...");

  try {
    const users = await User.find().select("email savedJobs");

    for (let user of users) {
      if (!user.email) continue;

      // Saved Jobs (user marked)
      const savedJobsHtml = user.savedJobs.length
        ? user.savedJobs
            .map(
              (job) => `
          <li>
            <strong>${job.title}</strong> at ${job.company_name} <br/>
            Location: ${job.location} | Salary: ${job.salary || "N/A"} <br/>
            <a href="${job.apply_link}" target="_blank">Apply Here</a>
          </li>
        `
            )
            .join("")
        : "<p>No saved jobs yet.</p>";

      // Fetch new jobs from last 24 hours
      const newJobs = await searchJobs("Software Developer", "India", true); // Customize per user if needed
      const last24h = newJobs.filter((job) => {
        if (!job.detected_extensions?.posted_at) return false;
        return job.detected_extensions.posted_at.includes("day"); // crude filter
      });

      const newJobsHtml = last24h.length
        ? last24h
            .map(
              (job) => `
          <li>
            <strong>${job.title}</strong> at ${job.company_name} <br/>
            Stipend/Salary: ${job.salary || "N/A"} <br/>
            Source: ${job.via || "Unknown"} <br/>
            <a href="${job.apply_link}" target="_blank">Apply Here</a>
          </li>
        `
            )
            .join("")
        : "<p>No new jobs in last 24h.</p>";

      // Final Email
      const emailHtml = `
        <h2>Hi 👋, here’s your daily job digest</h2>
        <h3>⭐ Your Saved Jobs</h3>
        <ul>${savedJobsHtml}</ul>

        <h3>🆕 New Jobs in Last 24h</h3>
        <ul>${newJobsHtml}</ul>

        <p>Good luck 🍀,  
        JobSearch Agent 🚀</p>
      `;

      await sendEmail(user.email, "📢 Your Daily Job Digest", emailHtml);
    }
  } catch (error) {
    console.error("❌ Daily Digest Error:", error);
  }
});
