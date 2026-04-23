
  import mongoose from "mongoose"

  const orderSchema = new mongoose.Schema({

       user:{type:mongoose.Schema.Types.ObjectId,
        ref:"User"
       },
       hub:{type:mongoose.Schema.Types.ObjectId,
        ref:"Hub"
       },
         razorpay_order_id:{type:String},
         razorpay_payment_id:{type:String},
         razorpay_signature:{type:String},
       price:{type:Number,required:true},
       paymentStatus:{type:String,default:"success"},
       purchaseDate:{type:Date,default:Date.now}
  })

  export default mongoose.model("Order",orderSchema);




  
//   import mongoose from "mongoose"

//   const orderSchema = new mongoose.Schema({

//        user:{type:mongoose.Schema.Types.ObjectId,
//         ref:"User"
//        },
//        hub:{type:mongoose.Schema.Types.ObjectId,
//         ref:"Hub"
//        },
//        price:{type:Number,required:true},
//        paymentStatus:{type:String,default:"success"},
//        purchaseDate:{type:Date,default:Date.now}
//   })

//   export default mongoose.model("Order",orderSchema);