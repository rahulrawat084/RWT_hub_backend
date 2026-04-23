
  import mongoose from "mongoose";
   
  const hubSchema = new mongoose.Schema({

      hubName: {type : String,required:true},
      state: {type : String,required:true},
      city: {type : String,required:true},
      area: {type : String,required:true},
      size: {type : String,required:true},
      price: {type : Number,required:true},
       description: {type : String,required:true},
       image: {type : String,default:" "},
       isAvailable: {type : Boolean,default:true},
       createdBy:{ type:mongoose.Schema.Types.ObjectId,ref:"Admin"}


  },
{
     timestamps:true,
     collection:"Hub"
})

 export default mongoose.model("Hub",hubSchema);