import Users from '../models/usersModel.js'

export default async function CheckAuth(req,res,next){
    const {uid}=req.cookies
    // console.log(uid);
    if(!uid){
      return  res.status(401).json({'error':"Not logged!"})
    }

    const user=await Users.findOne({_id:uid})
    if(!user){
        return res.status(404).json({'error':"user doesn't exists!!"})
    }
    res.user=user
    next()
}