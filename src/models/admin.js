
   import mongoose  from "mongoose";

   const adminSchema = new mongoose.Schema({
          name:{type:String,required:true},
          email:{type:String,required:true,unique:true},
          password:{type:String,required:true},
          isSuperAdmin:{type:Boolean,default:false},
            mobile:{type:Number,unique:true,required:true},
            image:{type:String,default:""}

          

   },{
        timestamps:true,
   },{
           collection:"Admin",
   })

       const Admin = mongoose.model("Admin",adminSchema);

       export default Admin;