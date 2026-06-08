import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import directoryRoutes from './routes/serveDirectory.js'
import fileRoutes from './routes/serveFiles.js'
import userRoutes from './routes/UserRoutes.js'
import db from './routes/db.js'
import auth from './routes/auth.js'

const app=express()
app.use(cors({
    origin:['http://127.0.0.1:5173','http://localhost:5173'],
    credentials:true
}))
app.use(cookieParser())

app.use(db)

app.use('/directory',auth,directoryRoutes)
app.use('/files',auth,fileRoutes)
app.use('/user',userRoutes)

app.options('/*splat',(req,res)=>{
    res.end('ok')
})
//READ
app.use((err,req,res,next)=>{
    res.status(err.status || 500).json({message:err.message})
})

//GET FILE
// app.use(express.static('public')) 
app.use((req,res)=>{
res.end('no such file')
})

app.listen(4400)
