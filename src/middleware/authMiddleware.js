


//   export const verifyToken = (req,res,next)=>{

// try{

// const authHeader = req.headers.authorization || req.headers.Authorization;

// if(!authHeader){
// return res.status(401).json({message:"no token provided"});
// }

// const token = authHeader.split(" ")[1];

// const decoded = jwt.verify(token,process.env.JWT_SECRET);

// req.user = decoded;

// next();

// }catch(err){

// res.status(401).json({message:"invalid token"});

// }

// }

import jwt from "jsonwebtoken";

export const verifyToken = (req,res,next)=>{

try{

const authHeader = req.headers.authorization;

if(!authHeader){
return res.status(401).json({message:"Token not provided"});
}

const token = authHeader.split(" ")[1];

const decoded = jwt.verify(token,process.env.JWT_SECRET);

req.user = decoded;

next();

}catch(err){

return res.status(401).json({message:"Invalid Token"});

}

};