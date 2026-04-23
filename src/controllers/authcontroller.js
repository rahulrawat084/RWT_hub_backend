
  import jwt from "jsonwebtoken";
  import bcrypt from "bcryptjs";
  import Admin from "../models/admin.js";
  import User from "../models/user.js";
 


   // JSON WEB TOKEN    

       const generateToken = (id,role)=>{
           return jwt.sign({id,role},process.env.JWT_SECRET,{expiresIn:"7d"});
       };

    //    ADMIN RIGISTER

       export const adminReigster = async (req,res)=>{
         try
         {
            const {name,email,mobile,password} = req.body;


            const  adminExists =  await Admin.findOne({
                  $or : [{email},{mobile}],
            })

            if(adminExists)
            {
                 return res.status(400).json({message:"Admin Already Exists"})
            }

            const hassedPassword = await bcrypt.hash(password,10);
           const image = req.file ? req.file.filename : "";
            await Admin.create({
                  name,
                  email,
                  mobile,
                  password:hassedPassword,
                  image,
            });

            res.status(201).json({message:"admin register successfully"})
         } catch(err){
             res.status(500).json({message:err.message});
         };
       }



       // ADMIN LOGIN 


    //    export const adminLogin = async (req,res)=>{

    //         try{
    //              console.log("apis hit");
                 
    //             const {name,mobile,password} = req.body;

    //             const admin = await Admin.findOne({name,mobile});

    //             if(!admin)
    //             {
    //                 return res.status(404).json({message:"Admin not found"})
    //             };

    //             const match = await bcrypt.compare(
    //                 password,admin.password
    //             );

    //             if(!match)
    //             {
    //                  return res.status(401).json({message:"invalid credintial"})
    //             };

    //             const token = generateToken(admin._id,"admin");

    //             res.json({
    //                 message:"Admin Login successfully",
    //                 token,
    //                 admin:{
    //                     id:admin._id,
    //                     name:admin.name,
    //                     mobile:admin.mobile,
    //                     image:admin.image,
    //                 }
    //             });
    //         } catch(err)
    //         {
    //             res.status(500).json({message:err.message});
    //         }
    //    }

    export const adminLogin = async (req,res)=>{

 try{

  console.log("Admin login API hit");

  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });

  if(!admin){
    return res.status(404).json({message:"Admin not found"});
  }

  const match = await bcrypt.compare(password, admin.password);

  if(!match){
    return res.status(401).json({message:"Invalid credentials"});
  }

  const token = generateToken(admin._id,"admin");

  res.json({
    message:"Admin Login successfully",
    token,
    admin:{
      id:admin._id,
      name:admin.name,
      email:admin.email,
      image:admin.image,
    }
  });

 }catch(err){
  res.status(500).json({message:err.message});
 }

}



        // USER REGISTER


       export const userRegister = async (req,res)=>{

              try
              {
              const {name,mobile,password,email} = req.body;

              const Exists = await User.findOne({
                  $or :[{email},{mobile}]
              });

              if(Exists)
              {
                return res.status(400).json({message:"user already existe"})
              };

              const hashed = await bcrypt.hash(password,10);

              const image = req.file ? req.file.filename : "";

              await User.create({
                  name,
                  email,
                  mobile,
                  image,
                  password:hashed,
                   status:"pending",
              });

              res.status(201).json({message:"Register successfull. wait for admin aproval. "})
            }catch(err)
            {
                res.status(500).json({message:err.message});
            }
        };


          // USER LOGIN 


        export  const userLogin = async (req,res)=>{
            try
            {
                 const {name,mobile,password} = req.body;

                 const user = await User.findOne({name,mobile});

                 if(!user)
                 {
                     return res.status(404).json({message:"user not found"});
                 }

                 if(user.status !== "approved")
                 {
                 return res.status(404).json({message:"Account not approved by admin"})
                 }

                 const match =  await bcrypt.compare(
                    password,
                    user.password
                 );

                 if(!match)
                 {
                    return res.status(401).json({message:"Invalid credinatils"})
                 };

                 const token = generateToken(user._id,"user");
                   
                  res.json ({

                      message:"Login successfully",
                      token,
                      user : {
                        name:user.name,
                        id:user._id,
                        mobile:user.mobile,
                         image:user.image
                      }
                  })  

            }catch(err)
            {
                 res.status(500).json({message:err.message});
            }
          }