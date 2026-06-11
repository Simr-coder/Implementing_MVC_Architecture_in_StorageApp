import { model, Schema } from "mongoose";

const schema=new Schema({   
name:{
    type:String,
    required:true,
    minLength:[3,"name field should be of atleast 3 characters"]
},
email:{
    type:String,
    required:true,
    match:/^[a-zA-Z0-9]/,
    unique:true
},
password:{
    type:String,
    required:true,
    minLength:4
},
rootDirId:{
    type:Schema.Types.ObjectId,
    required:true,
    ref:"Directory"
},
},{
    strict:"throw"
}) 

const Users=model('Users',schema)
export default Users
