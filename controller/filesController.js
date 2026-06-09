import { createWriteStream } from 'fs'
import {rm} from 'fs/promises'
import process from 'process'
import path from 'path'
import File from '../models/filesModel.js'
import Directory from '../models/directoryModel.js'
 
export const getFile=async(req,res,next)=>{
    const user=res.user
    const {id}=req.params
    const fileData= await File.findOne({_id:id,userId:user._id})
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

}

export const addFile=async (req,res)=>{
    const parentDirId=req.params.parentDirId || res.user.rootDirId
    const filename =req.headers.filename|| "untitled"
    const extension=path.extname(filename)
    const dirData=await Directory.findOne({_id:parentDirId,userId:res.user._id})
    if(!dirData){
        return res.status(404).json({message:"Parent Directory not found or you don't have access to it."})
    }

    try{
        const createFile=await File.insertOne({name:filename,extension,parentDir:parentDirId,userId:res.user._id})
        const fileId=createFile._id
        const fullFileName=`${fileId}${extension}`
        const writeStream=createWriteStream(`./public/${fullFileName}`)
        req.pipe(writeStream)
        req.on('end',()=>{
            return res.json({message:'File Uploaded Succesfully'})
        })
        req.on('error',async ()=>{
            await File.deleteOne({_id:fileId});
            await rm(`./public/${fullFileName}`);
            res.status(404).json({message:"Could not Upload File"})
        })
    }
    catch(err){
        res.status(500).json({message:err.message})
    }

}

export const removeFile=async (req,res,next)=>{
    const {id}=req.params
try {  
    const fileData= await File.findOne({_id:id,userId:res.user._id})
    if(!fileData) return res.status(404).json({message:"No such file"})
    await Directory.deleteOne({_id:id})   
    await rm(`./public/${id}${fileData.extension}`)
    res.end('file deleted successfully!!')
}
catch(err){
    next(err)
}
}

export const renameFile=async (req,res,next)=>{
    const {id}=req.params
    if(req.query.task=='rename'){
        try{
        const fileName= req.headers.newname || "untitled"
        // console.log(fileName);
        // fileName.name=
        const a=await File.updateOne({_id:id,userId:res.user._id},{$set:{name:fileName}})
        res.end('Renamed succesfully!')
        }
        catch(err){
            err.status=510
            next(err)
        }
    }
}
