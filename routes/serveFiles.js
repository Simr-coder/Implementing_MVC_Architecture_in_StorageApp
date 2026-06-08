import express from 'express'
import { createWriteStream } from 'fs'
import {rm} from 'fs/promises'
import process from 'process'
import path from 'path'
import { ObjectId } from 'mongodb'
const router=express.Router()


router.get("/:id",async(req,res,next)=>{
    const user=res.user
    const {id}=req.params
    const fileData= await res.filesCollection.findOne({_id:new ObjectId(id),userId:user._id})
    if(!fileData){
        res.status(404).json({message:"File Not found"})
    }

    if(req.query.action=='download'){
    res.setHeader('Content-Disposition',`attachment;filename=${fileData.name}`)
    }
    res.sendFile(`${process.cwd()}/public/${id}${fileData.extension}`,(err)=>{
        console.log(res.headersSent,err);
        if(!res.headersSent && err)
            res.status(err.status || 404).json({error:"file not found!"})
    })

})
router.post("/{:parentDirId}", async (req,res,next)=>{
    const parentDirId=req.params.parentDirId || res.user.rootDirId
    const filename =req.headers.filename|| "untitled"
    const extension=path.extname(filename)
    const {filesCollection, dirCollection}=res
    const dirData=await dirCollection.findOne({_id:new ObjectId(parentDirId),userId:res.user._id})
    if(!dirData){
        return res.status(404).json({message:"Parent Directory not found or you don't have access to it."})
    }

    try{
        const createFile=await filesCollection.insertOne({name:filename,extension,parentDir:new ObjectId(parentDirId),userId:res.user._id})
        const fileId=createFile.insertedId
        const fullFileName=`${fileId}${extension}`
        const writeStream=createWriteStream(`./public/${fullFileName}`)
        req.pipe(writeStream)
       return res.json({message:'File Uploaded Succesfully'})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }

})
router.delete("/:id",async (req,res,next)=>{
    const {id}=req.params
 try {  
    const fileData= await res.filesCollection.findOne({_id:new ObjectId(id),userId:res.user._id})
    if(!fileData) return res.status(404).json({message:"No such file"})
    await res.filesCollection.deleteOne({_id:new ObjectId(id)})   
    await rm(`./public/${id}${fileData.extension}`)
    res.end('file deleted successfully!!')
}
catch(err){
    next(err)
}
})

//Rename
router.patch("/:id",async (req,res,next)=>{
    const {id}=req.params
    if(req.query.task=='rename'){
        try{
        const fileName= req.headers.newname || "untitled"
        console.log(fileName);
        const a=await res.filesCollection.updateOne({_id:new ObjectId(id),userId:res.user._id},{$set:{name:fileName}})
        res.end('Renamed succesfully!')
         }
         catch(err){
            err.status=510
            next(err)
         }
    }
})
export default router