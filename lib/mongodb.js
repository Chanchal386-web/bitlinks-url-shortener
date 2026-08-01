import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI;
console.log("Mongo URI:", uri);
if (!uri) {
  throw new Error("Add Mongo URI to .env.local");
}
// console.log("URI exists:", !!process.env.MONGODB_URI);
const options = {};




let client ;
let clientPromise;

if (!process.env.MONGODB_URI) {
  throw new Error('Add  Mongo URI to .env.local');
}

if(process.env.NODE_ENV === 'development'){
    if(!global._mongoClientPromise){
        client = new MongoClient(uri);
        global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
}else{
     client = new MongoClient(uri, options);
     clientPromise = client.connect();

}

export default clientPromise


