// src/cron/jobNotifier.js
import cron from "node-cron";
import SavedJob from "../models/SavedJob.js";
import nodemailer from "nodemailer";

// runs every day at 9 AM
cron.schedule("0 9 * * *", async () => {
  console.log("📩 Sending job digest...");

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000); // last 24 hrs
  const jobs = await SavedJob.find({ savedAt: { $gte: since } });

  if (jobs.length === 0) return;

  // Group jobs by userEmail
  const users = {};
  jobs.forEach((job) => {
    if (!users[job.userEmail]) users[job.userEmail] = [];
    users[job.userEmail].push(job);
  });

  for (const [email, jobsList] of Object.entries(users)) {
    await sendMail(email, jobsList);
  }
});
