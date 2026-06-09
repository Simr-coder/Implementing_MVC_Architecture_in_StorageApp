import { Schema, SchemaTypes,model } from "mongoose";

const schema=new Schema({   
filename:{
    type:String,
    required:true
},
userId:{
    type: SchemaTypes.ObjectId,
    required:true,
    ref:'users'
},
parentDir:{
    type: SchemaTypes.ObjectId || null,
    ref:'directory'
},
}) 

 const Directory=model('Directory',schema)
 export default Directory
