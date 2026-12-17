import { MongoClient } from "mongodb";
import "dotenv/config"

console.log("ciao")

// -----------------------------------------------
// COLLEGAMENTO DB
// -----------------------------------------------

const mongoUri = process.env.MONGO_URI
const dbName = process.env.MONGO_DB_NAME

if(!mongoUri || !dbName) 
	throw new Error("Config Error: env variable is not defined!")

const mongoClient = new MongoClient(mongoUri)

const dbFoodDelivery = mongoClient.db(dbName)

const filter = {
  'cucina': 'pizza'
};
const maxTimeMS = 60000;

const ristorantiPizza = await dbFoodDelivery.collection("ristoranti").find(
	filter, { maxTimeMS: maxTimeMS, projection: { nome: 1, _id: 0 }, sort: {nome: -1} }
).toArray()

console.log(ristorantiPizza)

// console.log(await dbFoodDelivery.command({ ping: 1 }))

const countRistoranti = await dbFoodDelivery.collection("ristoranti").countDocuments()
console.log(countRistoranti)

const ordiniRistorantiInfo = await dbFoodDelivery.collection("ordini").aggregate(
[
	{
		"$limit": 5
	},
  {
    "$lookup": {
        from: "ristoranti",
        localField: "ristoranteId",
        foreignField: "_id",
        as: "ristoranteInfo"
      }
  }
]
).toArray();

console.log(ordiniRistorantiInfo)