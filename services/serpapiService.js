import { getJson } from "serpapi";
import dotenv from "dotenv";
dotenv.config();

export async function fetchJobsFromSerpApi(queryParams) {
  // 🔹 Define defaults
  const defaults = {
    role: "software developer",
    location: "India",
    type: "full-time",
  };

  // 🔹 Merge query params with defaults
  const params = {
    engine: "google_jobs",
    api_key: process.env.SERPAPI_KEY,
    q: queryParams.jobRole || defaults.role,
    location: queryParams.location || defaults.location,
    employment_type: queryParams.type || defaults.type,
    hl: "en",
  };

  return new Promise((resolve, reject) => {
    getJson(params, (json) => {
      if (json.error) return reject(json.error);
      if (!json.jobs_results) return reject("No jobs found");
      resolve(json.jobs_results);
    });
  });
}
