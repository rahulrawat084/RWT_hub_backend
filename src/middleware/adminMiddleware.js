
//    import jwt from "jsonwebtoken";
     
//   export const adminVerify = async(req,res,next)=>{
        
//     try
//     {
//          if(!req.user)
//          {
//             res.status(401).json({message:"nauthorized"});
//          }

//         //  if(req.user.roll !=="admin")
//          if(req.user.role !=="admin")
//          {
//              res.status(403).json({message:"permission failed only ADMIN can access"});
//          }

//          next();
//     } catch(err)
//     {
//         res.status(500).json({message:err.message});
//     }
//   }

// export const adminVerify = (req,res,next)=>{

// try{

// if(!req.user){
// return res.status(401).json({message:"Unauthorized"});
// }

// if(req.user.role !== "admin"){
// return res.status(403).json({message:"Permission failed. Only ADMIN can access"});
// }

// next();

// }catch(err){

// res.status(500).json({message:err.message});

// }

// }


export const adminVerify = (req,res,next)=>{

if(!req.user){
return res.status(401).json({message:"Unauthorized"});
}

if(req.user.role !== "admin"){
return res.status(403).json({message:"Admin access only"});
}

next();

};