import express from "express";
import {
  login,
  signUp,
  logOut,
  sendOtp,
  verifyOtp,
  resetPassword,
  googleSignup,
} from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/signup", signUp);
authRouter.post("/login", login);
authRouter.get("/logout", logOut);
authRouter.post("/sendotp", sendOtp);
authRouter.post("/verifyotp", verifyOtp);
authRouter.post("/resetpassword", resetPassword);
authRouter.post("/googleauth", googleSignup);

export default authRouter;
