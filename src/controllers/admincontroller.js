
    import Order from "../models/order.js";
    import Hub from "../models/hub.js";
    import User from "../models/user.js";


     export const   adminDashboard = async(req,res)=>{
        try
        {
            const totalUser = await User.countDocuments();

            const totalHub = await Hub.countDocuments();

            const totalOrder = await Order.countDocuments();

            const totalSold = await Hub.countDocuments({isAvailable:false});

            const orders = await Order.find();

            const totalRevenue = orders.reduce((sum,order)=>{
                  return sum+order.price
            },0)

            res.json({
                totalUser,
                totalOrder,
                totalHub,
                totalSold,
                totalRevenue
            })
        }  catch(err)
        {
            res.status(500).json({message:err.message});
        }
     }

       //  APPROVED USER 

     export const approveUser = async (req,res)=>{
        try
        {
            const userId = req.params.id;

            const user = await User.findById(userId);
            if(!user)
            {
                res.status(404).json({message:"user not found"});
            }

            user.status = "approved";

            await user.save();

            res.json({message:"user approved successfully"});
            
        }catch(err)
        {
            res.status(500).json({message:err.message});
        }
     }


     // SHOW PENDING LIST

       export const pendingList = async (req,res)=>{
         try{
            const pending = await User.find({status:"pending"}).select("-password");  

            res.json(pending);
         }
          catch(err)
          {
            res.status(500).json({message:err.message});
          }
       }