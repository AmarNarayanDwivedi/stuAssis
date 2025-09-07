import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: String,
    company_name: String,
    location: String,
    via: String,
    description: String,
    salary: String,
    apply_link: String,
    posted_at: String,
    platform: String, // e.g. Google Jobs, LinkedIn, etc.
  },
  { _id: false } // avoid MongoDB auto _id for each saved job
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    description: { type: String },
    photoUrl: { type: String, default: "" },
    resetOtp: { type: String },
    otpExpires: { type: Date },
    isOtpVerifed: { type: Boolean, default: false },

    // 🔹 Saved Jobs
    savedJobs: [jobSchema],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
