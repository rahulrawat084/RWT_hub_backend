
// import razorpay from "../config/razorpay.js"

// // CREATE ORDER
// export const createOrder = async (req,res)=>{
          

//      try{

//                 if(!req.params.amt){
//    return res.status(400).json({message:"Amount required"})
// }

//         // const options = {
//         //     amount : req.params.amt * 100,
//         //     currency : "INR",
//         //     receipt : "receipt_order_74394"
//         // }

//              const options = {
//     amount: Number(req.params.amt) ,
//     // amount: Number(req.params.amt) * 100,
//     currency: "INR",
//     receipt: "receipt_order_74394"
// }

//         const order = await razorpay.orders.create(options)

//         if(!order){
//             return res.status(500).send("Some error occured")
//         }

//         res.json(order)


//     }catch(error){
//   console.log("Razorpay Error:", error);
//   res.status(500).json({
//     message:"Order creation failed",
//     error:error.message
//   });
// }
    
//     //catch(error){

//     //     res.status(500).send(error);

//     // }

// }


// // PAYMENT SUCCESS
// export const paymentSuccess = async (req,res)=>{

//     res.send("Payment Successfully Done")

//     res.end()

// }




import crypto from "crypto"
import Order from "../models/order.js";
import Hub from "../models/hub.js";
import razorpay from "../config/razorpay.js";
export const createOrder = async (req,res)=>{

try{

const amount = Number(req.params.amt)
const hubId = req.body.hubId;

const testAmount = 1000;

if(!hubId){
return res.status(400).json({
message:"HubId required"
})
}

const hub = await Hub.findById(hubId)

if(!hub){
return res.status(404).json({
message:"Hub not found"
})
}

if(!hub.isAvailable){
return res.status(400).json({
message:"Hub already sold"
})
}

const options = {

// amount: amount * 100,
 amount: testAmount,

currency:"INR",

receipt:"receipt_"+Date.now()

}

const order = await razorpay.orders.create(options)

res.json(order)

}catch(error){

console.log("Razorpay Error:",error)

res.status(500).json({
message:"Order creation failed"
})

}

}



  // // CREATE ORDER

// export const createOrder = async (req,res)=>{
          

//      try{

//                 if(!req.params.amt){
//    return res.status(400).json({message:"Amount required"})
// }

//           const options = { amount: Number(req.params.amt) ,
//     // amount: Number(req.params.amt) * 100,
//     currency: "INR",
//     receipt: "receipt_order_74394"
// }

//         const order = await razorpay.orders.create(options)

//         if(!order){
//             return res.status(500).send("Some error occured")
//         }

//         res.json(order)


//     }catch(error){
//   console.log("Razorpay Error:", error);
//   res.status(500).json({
//     message:"Order creation failed",
//     error:error.message
//   });
// }
    
// }

export const paymentSuccess = async (req,res)=>{

try{

const {

razorpay_order_id,
razorpay_payment_id,
razorpay_signature,
hubId

} = req.body


////////////////////////////////////////
// VERIFY PAYMENT
////////////////////////////////////////

const body = razorpay_order_id + "|" + razorpay_payment_id

const expectedSignature = crypto
.createHmac("sha256",process.env.RAZORPAY_SECRET)
.update(body)
.digest("hex")


if(expectedSignature !== razorpay_signature){

return res.status(400).json({
message:"Payment verification failed"
})

}


////////////////////////////////////////
// SAVE ORDER
////////////////////////////////////////

const order = new Order({

hub:hubId,

price:0,

razorpay_order_id,

razorpay_payment_id,

razorpay_signature

})

await order.save()


////////////////////////////////////////
// MARK HUB SOLD
////////////////////////////////////////

await Hub.findByIdAndUpdate(hubId,{

isAvailable:false

})


res.json({

message:"Payment verified and hub booked"

})

}catch(err){

console.log(err)

res.status(500).json({

message:"Payment verification error"

})

}

}





