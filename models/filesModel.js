import { model, Schema } from "mongoose";

const schema=new Schema({    
name:{
    type:String,
    required:true
},
extension:{
    type:String,
    required:true
},
parentDir:{
    type:Schema.Types.ObjectId,
    required:true
},
userId:{
    type:Schema.Types.ObjectId,
    required:true
},
}) 

const File =model('Files',schema)
export default File
