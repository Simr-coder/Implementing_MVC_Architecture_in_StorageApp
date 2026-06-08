import { MongoClient } from "mongodb";

const client=new MongoClient('mongodb://127.0.0.1:27017')
await client.connect()

const db=client.db("hi")
const collection= db.collection('kk')

const r=await collection.updateOne({name:"Shyam"},{$set:{age:20}},{upsert:true})
