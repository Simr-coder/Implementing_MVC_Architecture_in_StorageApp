import User from '../models/usersModel.js'
import Directory from '../models/directoryModel.js'
import mongoose from 'mongoose'
import crypto from 'crypto'

export const key="my-secret-key123"
export const loginUser=async (req,res,next)=>{
       const {password,email}=req.body
    //    console.log(req.headers.cookie,"jjj");
       const user=await User.findOne({email,password}).lean()
       
       if(user==[]){
        return res.status(404).json({err:"Invalid Credentials!"})
       }
const cookieParser=JSON.stringify({
id:user._id.toString(),
expriry:Date.now()/1000 + 1000*60*60*24
})
const mac=crypto.createHash('sha256').update(cookieParser).update(key).digest('base64url')
       res.cookie('token',`${Buffer.from(cookieParser).toString('base64url')}.${mac}`,{
        httpOnly:true,
        maxAge:1000*60*60*24
    });
       res.status(200).json({message:'logged in'})

}

export const registerUser=async (req,res,next)=>{
    const {name,password,email}=req.body
    const session=await mongoose.startSession()
     try{
        // const u=await User.find({email:email}).lean();
        // if(u.length)
        //    return res.status(409).json({msg:'already Exists!'})

        const userId=new mongoose.Types.ObjectId()
        const rootDirId=new mongoose.Types.ObjectId()

        session.startTransaction()

        await User.insertOne({
            _id:userId,
            name,
            email,
            password,
            rootDirId
        },{session})

        await Directory.insertOne({
            _id:rootDirId,
            userId,
            name:`root-${email}`,
            parentDir:null,
        },{session})
        await session.commitTransaction()      
        res.status(201).json({message:'Created succesfully!'})
        }
        catch(err){
            if(err.code==11000) return res.status(409).json({msg:'already Exists!'})  
            session.abortTransaction()
            if(err.code == 121 ) res.status(400).json({error:"Invalid Input"})
            else next(err)
        }

}


export const logoutUser=(req,res)=>{
    res.clearCookie('uid');
   res.status(200).json({message:'logged out'})
}