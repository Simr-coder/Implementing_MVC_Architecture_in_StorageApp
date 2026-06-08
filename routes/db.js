import { MongoClient } from "mongodb";

const client=new MongoClient('mongodb://127.0.0.1:27017')
await client.connect()
const db=client.db("storageApp")

export default function (req,res,next){
    res.db=db
    res.client=client
    const userValidator={$jsonSchema:{
        required:['name','email','password','rootDirId'],
        properties:{
            name:{bsonType:'string'},
            email:{bsonType:'string'},
            password:{bsonType:'string'},
            rootDirId:{bsonType:'object'},
        },
        
    }}
    const usersCollection=db.createCollection("users");
    const filesCollection=db.createCollection("files")    
    const dirCollection=db.createCollection("directory")
    res.dirCollection=dirCollection
    res.filesCollection=filesCollection
    res.usersCollection=usersCollection
    next();
}