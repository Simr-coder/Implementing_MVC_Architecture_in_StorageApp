import { ObjectId } from 'mongodb'

export default async function CheckAuth(req,res,next){
    const {uid}=req.cookies
    console.log(uid);
    if(!uid){
      return  res.status(401).json({'error':"Not logged!"})
    }

    const user=await res.usersCollection.findOne({_id:new ObjectId(uid)})
    if(user==[]){
        return res.status(404).json({'error':"user doesn't exists!!"})
    }
    res.user=user
    next()
}