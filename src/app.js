
  import express from "express";
  import cors from  "cors";
  import authRoutes from "./routes/authRoutes.js";
  import hubRoutes from "./routes/hubRoutes.js";
  import orderRoutes from "./routes/orderRoutes.js";
  import adminRoutes from "./routes/adminRoutes.js";
  // import paymentRoutes from "./routes/paymentRoutes.js";
  import paymentRoutes from "./routes/paymentRoutes.js"
  
  const app = express();

   app.use(cors({
         origin:true,
         credentials:true
          }))
  
          app.use(express.json());
  app.use(express.urlencoded({extended:true}));

  app.use("/uploads",express.static("uploads"));
    // app.use("/uploads",express.static("uploads"));

  app.use("/api/auth",authRoutes);
  app.use("/api/hubs",hubRoutes);
  app.use("/api/orders",orderRoutes);
  app.use("/api/admin",adminRoutes);
  // app.use("/api/payment",paymentRoutes);
  app.use("/api/payment", paymentRoutes)


  export default app;