

// import express from "express"
// import { createOrder, paymentSuccess } from "../controllers/paymentcontroller.js";

// const router = express.Router()

// router.post("/orders/:amt", createOrder)

// router.post("/success", paymentSuccess)

// export default router;

import express from "express"
import { createOrder, paymentSuccess } from "../controllers/paymentcontroller.js";

const router = express.Router()

router.post("/orders/:amt", createOrder)

router.post("/success", paymentSuccess)

export default router