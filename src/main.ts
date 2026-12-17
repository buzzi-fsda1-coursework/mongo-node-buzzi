import { MongoClient } from "mongodb";
import "dotenv/config"

console.log("ciao")

const mongoUri = process.env.MONGO_URI
const dbName = process.env.MONGO_DB_NAME

if(!mongoUri || !dbName) 
	throw new Error("Config Error: env variable is not defined!")

const mongoClient = new MongoClient(mongoUri)

const dbFoodDelivery = mongoClient.db(dbName)

//console.log(await dbFoodDelivery.command({ ping: 1 }))

const countRistoranti = await dbFoodDelivery.collection("ristoranti").countDocuments()
console.log(countRistoranti)

