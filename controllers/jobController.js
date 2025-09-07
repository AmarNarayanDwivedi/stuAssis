import { fetchJobsFromSerpApi } from "../services/serpapiService.js";
import { saveJobs } from "../services/jobStorage.js";
import SavedJob from "../models/SavedJob.js";
import User from "../models/UserModel.js";

export const getJobs = async (req, res) => {
  try {
    let jobs = await fetchJobsFromSerpApi(req.query);

    // 🔹 Salary filter (optional)
    if (req.query.salary_min) {
      jobs = jobs.filter((job) => {
        if (job.detected_extensions?.salary) {
          const salaryText = job.detected_extensions.salary;
          const salaryNum = parseInt(salaryText.replace(/\D/g, ""));
          return salaryNum >= parseInt(req.query.salary_min);
        }
        return true;
      });
    }

    // 🔹 Remote filter (optional)
    if (req.query.remote === "true") {
      jobs = jobs.filter(
        (job) =>
          job.title?.toLowerCase().includes("remote") ||
          job.description?.toLowerCase().includes("remote")
      );
    }

    res.json({ jobs, message: "Jobs fetched successfully ✅" });
  } catch (err) {
    console.error("❌ SerpApi error:", err);
    res.status(400).json({ error: err.toString() });
  }
};

// Save a job for the logged-in user
export const saveJob = async (req, res) => {
  try {
    const userId = req.userId;
    const job = req.body; // frontend sends job details

    let user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Prevent duplicate save
    const alreadySaved = user.savedJobs.some(
      (j) => j.title === job.title && j.company_name === job.company_name
    );
    if (alreadySaved) {
      return res.status(400).json({ message: "Job already saved" });
    }

    user.savedJobs.push(job);
    await user.save();

    return res
      .status(200)
      .json({ message: "Job saved successfully", savedJobs: user.savedJobs });
  } catch (error) {
    return res.status(500).json({ message: `Save job error ${error}` });
  }
};

// Get all saved jobs for user
export const getSavedJobs = async (req, res) => {
  try {
    const userId = req.userId;
    let user = await User.findById(userId).select("savedJobs");
    if (!user) return res.status(404).json({ message: "User not found" });

    return res.status(200).json(user.savedJobs);
  } catch (error) {
    return res.status(500).json({ message: `Get saved jobs error ${error}` });
  }
};

// Remove a saved job
export const removeSavedJob = async (req, res) => {
  try {
    const userId = req.userId;
    const { title, company_name } = req.body;

    let user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.savedJobs = user.savedJobs.filter(
      (j) => !(j.title === title && j.company_name === company_name)
    );
    await user.save();

    return res
      .status(200)
      .json({ message: "Job removed successfully", savedJobs: user.savedJobs });
  } catch (error) {
    return res.status(500).json({ message: `Remove saved job error ${error}` });
  }
};
