// src/models/SavedJob.js
import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: String,
  company_name: String,
  location: String,
  description: String,
  salary: String,
  apply_link: String,
  posted_at: String,
  userEmail: String, // 🔹 link saved jobs to a user
  savedAt: { type: Date, default: Date.now },
});

export default mongoose.model("SavedJob", jobSchema);
