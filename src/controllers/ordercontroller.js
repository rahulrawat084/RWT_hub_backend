
  import Order from "../models/order.js";
  import Hub from "../models/hub.js";

     // BUY HUB
//     export const buyHub = async (req,res)=>{
  
//             try
//             {
//                   const hubId = req.params.id;
//                   const userId = req.user.id;

//                   // FIND HUB

//                   const hub = await Hub.findById(hubId);

//                   if(!hub)
//                   {
//                    return res.status(404).json({message:"hub not found"});
//                   }

//                   // AVALIABLE HUB

//                   if(!hub.isAvailable)
//                   {
//                     return res.status(400).json({message:"hub already sold out"});
//                   }


//                   // ORDER CREATE KARNA 

//                 //  const createHub =  await Order.create({
//                 //       user:userId,
//                 //        hub:hubId,
//                 //        price:hub.price,
//                 //        paymentStatus:"success",
//                 //  })
// const order = await Order.create({

// user: req.user.id,

// hub: hubId,

// price: hub.price,

// paymentStatus: "success"

// });


//                  // HUB MARK KARNA 

//                  hub.isAvailable = false;

//                  await hub.save();

//                  res.status(200).json({message:"HUB purchased successfully",createHub});
//             } catch(err)
//             {
//                 res.status(500).json({message:err.message});
//             }
//     }


export const buyHub = async (req,res)=>{

try{

const hubId = req.params.id;
const userId = req.user.id;

const hub = await Hub.findById(hubId);

if(!hub){
return res.status(404).json({message:"Hub not found"});
}

if(!hub.isAvailable){
return res.status(400).json({message:"Hub already sold"});
}

const order = await Order.create({

user: userId,
hub: hubId,
price: hub.price,
paymentStatus: "success"

});

hub.isAvailable = false;
await hub.save();

res.status(200).json({
message:"Hub purchased successfully",
order
});

}catch(err){

res.status(500).json({message:err.message});

}

}

          // GET ALL ORDER 

          export const getAllOrder = async (req,res)=>{
              try
              {
                 const orders = await Order.find().populate("user","name mobile email").populate("hub","hubName price state city");
                 
                 res.status(200).json(orders);
                 
              }  catch(err)
              {
                res.status(404).json({message:err.message});
              }
          }

          // GET USER ORDER

          // export const getuserOrder = async(req,res)=>{
          //    try{
  
          //          const userid = req.user.id;

          //          const orders = await Order.find({user:userid}).populate("hub","hubName price state city");

          //    res.status(200).json(orders);
          //     } catch(err)

          //     {
          //       res.status(500).json({message:err.message});
          //     }
          // }


//           export const getuserOrder = async(req,res)=>{
// try{

// const orders = await Order.find().populate("hub","hubName price state city");

// res.status(200).json(orders);

// }catch(err){

// res.status(500).json({message:err.message});

// }
// }

export const getuserOrder = async(req,res)=>{

try{

const userId = req.user.id;

const orders = await Order
.find({ user: userId })
.populate("hub","hubName price state city");

res.status(200).json(orders);

}catch(err){

res.status(500).json({message:err.message});

}

}