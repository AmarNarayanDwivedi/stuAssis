import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  title: String,
  company_name: String,
  location: String,
  via: String,
  description: String,
  salary: String,
  apply_link: String,
  posted_at: String,
  created_at: { type: Date, default: Date.now },
});

// prevent duplicates (optional)
JobSchema.index({ title: 1, company_name: 1, location: 1 }, { unique: true });

export default mongoose.model("Job", JobSchema);
