import express from "express";
import { logout,login,signup,verifyEmail,forgotPassword,resetPassword,checkAuth} from "../controllers/Auth_control.js";
import {verifyToken} from "../middleware/verifyToken.js"
const router = express.Router();

router.get("/check-auth",verifyToken,checkAuth);

router.post("/signup", signup);

router.post("/login", login);

router.post("/admin_login", login);

router.post("/logout", logout);

router.post("/verify-email",verifyEmail);

router.post("/forgot-password",forgotPassword);

router.post("/reset-password",resetPassword);

export default router;