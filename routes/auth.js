import { key } from '../controller/userController.js';
import Users from '../models/usersModel.js'
import crypto from 'crypto'

export default async function CheckAuth(req,res,next){
    const [uid,hmac]=req.cookies.token.split('.')
    const data=Buffer.from(uid,'base64url').toString()
    const {id,expiry}=JSON.parse(data)
    const newSignature=crypto.createHash('sha256').update(data).update(key).digest('base64url')
    // console.log(hmac,newSignature);
    if(!uid || newSignature!=hmac){
    res.clearCookies('token')
      return  res.status(401).json({'error':"Not logged!"})
    }

    const user=await Users.findOne({_id:id})
    if(!user){
        return res.status(404).json({'error':"user doesn't exists!!"})
    }
    res.user=user
    next()
}