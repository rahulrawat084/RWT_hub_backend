      
import express from "express";
import upload from "../config/multer.js";
import { adminReigster, adminLogin, userRegister, userLogin } from "../controllers/authcontroller.js";
import { registerValidation } from "../middleware/validation.js";

const router = express.Router();

router.post("/register", upload.single("image"), registerValidation, adminReigster);
router.post("/login", adminLogin);

router.post("/user/userRegister", upload.single("image"), registerValidation, userRegister);
router.post("/user/login", userLogin);

export default router;