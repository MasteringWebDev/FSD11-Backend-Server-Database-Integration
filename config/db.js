import { MongoClient } from 'mongodb'
import dotenv from 'dotenv'
dotenv.config()

const client = new MongoClient(process.env.MONGODB_URL)
let db = null

export async function connectDB() {
  await client.connect()

  db = client.db('taskmanagerdb')
  
  console.log('Database connected ✅')
}

export function getDB() {
  return db
}