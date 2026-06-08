import express from 'express'
import { ObjectId } from 'mongodb'

const router=express.Router()


router.get("/{:id}",async (req,res,next)=>{
    const {filesCollection, dirCollection}=res
    const user=res.user
    const id=req.params.id || user.rootDirId.toString()
    console.log(id);
    const dirData=await dirCollection.findOne({_id:new ObjectId(id),userId:user._id})
    if(!dirData){
        return res.status(404).json({message:"Directory not found or you don't have access to it."})
    }
        let allFiles=
       {
        files:await filesCollection.find({parentDir:new ObjectId(id)}).toArray(),
        folders:await dirCollection.find({parentDir:new ObjectId(id)}).toArray()
        }
        res.json(allFiles)
        console.log(allFiles);
})
const a=router.route('')

router.post("/{:parentId}",async (req,res,next)=>{
    const user=res.user
    const dirCollection=res.dirCollection
    const filename=req.headers.foldername
    const parId=req.params.parentId || user.rootDirId.toString()
    const dirId=await dirCollection.insertOne({filename,parentDir:new ObjectId(parId),userId:user._id})
    res.end('Folder Created succesfully!')

})

router.delete('/:id',async (req,res)=>{
    const {id}=req.params
    const arr=[]
    let m=await res.dirCollection.findOne({_id:new ObjectId(id)})
   await includeObj(m)
    // a.map(folder=>includeObj(folder))
   async function includeObj(folder){
    if(!folder){
        return
    }
        const {_id:id}=folder;
        arr.push(id);
        console.log('arrm',arr);
      let a=await res.dirCollection.find({parentDir:new ObjectId(id)}).toArray()
      let b=await res.filesCollection.find({parentDir:new ObjectId(id)}).toArray()
      let c=[...a,...b]
       for(let i=0;i<c.length;i++){
        await includeObj(c[i])
       }

    }
  console.log('arr',arr);
    res.end('File successfully deleted!!')
})

router.patch("/:id",async (req,res,next)=>{
    const {id}=req.params
    const user=res.user
    const dirCollection=res.dirCollection
    console.log(id);
    if(req.query.task=='rename'){
        try{
         const a=await dirCollection.updateOne({_id:new ObjectId(id),userId:user._id},{$set:{filename:req.headers.newname}})          
         console.log(a);
         res.end('Renamed succesfully!') 
     }
     catch(err){
        res.end(err.message)
     }
    }
})


export default router