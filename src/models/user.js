
     import mongoose from "mongoose";

      const  userSchema = new mongoose.Schema({
          name:{type:String,required:true},
          password:{type:String,required:true},
          email:{type:String,required:true,unique:true},
          mobile:{type:Number,unique:true,required:true},
           status:{type:String,enum:["pending","approved","blocked"],default:"pending"},
           image:{type:String,default:""}
          },
        {
             timestamps:true
        },{
             Collection:"User",
        })

         const User = mongoose.model("User",userSchema);

         export default User; 