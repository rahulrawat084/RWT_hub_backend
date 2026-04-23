
   import dotenv from "dotenv";
   dotenv.config(); 
   import connectDB from "./src/config/db.js";
   import app from "./src/app.js";


    connectDB();  

    const PORT = process.env.PORT || 5678;

// console.log("KEY ID:", process.env.RAZORPAY_KEY_ID)
// console.log("SECRET:", process.env.RAZORPAY_SECRET)
    app.listen(PORT,()=>{
          console.log("Server is running on PORT=",PORT);
    })