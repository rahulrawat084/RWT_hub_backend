
   import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { adminVerify } from "../middleware/adminMiddleware.js";
import { adminDashboard, approveUser, pendingList } from "../controllers/admincontroller.js";

   const router = express.Router();


     router.get("/dashboard",verifyToken,adminVerify,adminDashboard);
     router.put("/approve-user/:id",verifyToken,adminVerify,approveUser);
     router.get("/pending",verifyToken,adminVerify,pendingList);
     export default router;