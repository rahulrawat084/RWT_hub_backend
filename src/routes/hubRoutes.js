import express from "express";
import upload from "../config/multer.js";
import { addHub, getAllHub, getHubbyID, updateHub, deleteHub, buyHub } from "../controllers/hubcontroller.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { adminVerify } from "../middleware/adminMiddleware.js";
import { hubValidation } from "../middleware/validation.js";

const router = express.Router();

router.post("/add", upload.single("image"), verifyToken, adminVerify, hubValidation, addHub);
router.get("/", getAllHub);
router.get("/:id", getHubbyID);
router.put("/:id", verifyToken, adminVerify, hubValidation, updateHub);
router.delete("/:id", verifyToken, adminVerify, deleteHub);
router.put("/buy/:id", buyHub);

export default router;
