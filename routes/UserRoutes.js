import express from 'express'
import { loginUser, logoutUser, registerUser } from '../controller/userController.js'

const router=express.Router()

router.use('/',express.json())

router.post("/login",loginUser)

router.post("/register",registerUser)

router.post('/logout',logoutUser)

export default router