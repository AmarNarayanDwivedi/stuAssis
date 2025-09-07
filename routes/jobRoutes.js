import express from "express";
import {
  getJobs,
  saveJob,
  getSavedJobs,
  removeSavedJob, // <-- make sure name matches controller export
} from "../controllers/jobController.js";
import isAuth from "../middleware/isAuth.js";

const router = express.Router();

// Public
router.get("/", getJobs);

// Protected
router.post("/save", isAuth, saveJob);
router.get("/saved", isAuth, getSavedJobs);
router.delete("/remove", isAuth, removeSavedJob);

export default router;
