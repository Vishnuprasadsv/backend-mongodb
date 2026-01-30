import { MongoClient } from "mongodb";


const url = "mongodb+srv://vishnusvprasad:vishnu123@cluster0.mnbdvyp.mongodb.net/";

const dbname = "sample_mflix";

const client = new MongoClient(url);

let db;
const dbfunction = async() => {
    await client.connect();

    console.log("connected successfully");

    db = client.db(dbname)
    
}

export {db,dbfunction};