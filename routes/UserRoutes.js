import express from 'express'
import { ObjectId } from 'mongodb'

const router=express.Router()

router.use('/',express.json())

router.post("/login",async (req,res,next)=>{
    const usersCollection=res.usersCollection
       const {password,email}=req.body
       console.log(req.headers.cookie,"jjj");
       const user=await usersCollection.findOne({email,password})
       if(user==[]){
        return res.status(404).json({err:"Invalid Credentials!"})
       }

       res.cookie('uid',user._id.toString(),{
        httpOnly:true,
        maxAge:1000*60*60*24
    });
       res.status(200).json({message:'logged in'})

})

router.post("/register",async (req,res,next)=>{
    const {name,password,email}=req.body
    const usersCollection=res.usersCollection
    const directoryCollection=res.directoryCollection
    const session=client.startSession()
     try{
        const u=await usersCollection.find({email:email}).toArray();
        if(u.length)
           return res.status(409).json({msg:'already Exists!'})

        const userId=new ObjectId()
        const rootDirId=new ObjectId()

        session.startTransaction()

        await usersCollection.insertOne({
            _id:userId,
            name,
            email,
            password,
            rootDirId
        },{session})
        await directoryCollection.insertOne({
            _id:rootDirId,
            userId,
            name:`root-${email}`,
            parentDir:null,
        },{session})
        session.commitTransaction()
        await usersCollection.updateOne({_id:userRootId.insertedId},
                        {$set:{rootDirId:userRootDir.insertedId}})
       
            res.status(201).json({message:'Created succesfully!'})
        }
        catch(err){
            session.abortTransaction()
            if(err.code == 121 ) res.status(400).json({error:"Invalid Input"})
            else next(err)
        }

})

router.post('/logout',(req,res)=>{
    res.clearCookie('uid');
   res.status(200).json({message:'logged out'})
})

export default router