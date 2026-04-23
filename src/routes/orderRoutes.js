

import express from "express";

import { buyHub, getAllOrder, getuserOrder } from "../controllers/ordercontroller.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();


// BUY HUB
router.post("/buy/:id",verifyToken, buyHub);


// GET ALL ORDERS
router.get("/all", getAllOrder);


// GET USER ORDERS
router.get("/myorders",verifyToken, getuserOrder);


export default router;







//   import express from "express";

// import { buyHub, getAllHub } from "../controllers/hubcontroller.js";
// import { getuserOrder } from "../controllers/ordercontroller.js";

//    const router = express.Router();

//      // BUY HUB
//    router.post("/buy/:id",buyHub)

//    // GET ALL ORDERS

//    router.get("/all",getAllHub);

//    // GET USER ORDER

// //    router.get("/orders",getuserOrder);

//   router.get("/getall",getuserOrder)

//      export default router;