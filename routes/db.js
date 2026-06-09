import mongoose from "mongoose";


export default async function dbConnect (req,res,next){
try{
    await mongoose.connect('mongodb://127.0.0.1:27017/storageApp')
    next()
}
catch(err){
    next(err);
}

}