require('dotenv').config()
const mongoose=require("mongoose");
const {MongoClient,ServerApiVersion} = require('mongodb');


const url = process.env.DATABASE || "mongodb://127.0.0.1:27017/respire";
// const client = new MongoClient(url, {
//     serverApi: {
//       version: ServerApiVersion.v1,
//       strict: true,
//       deprecationErrors: true,
//     }
//   });
const dbconnect=async ()=>{
    try{
        // callback function.then((oncomplete)=>{},(onfailure)=>{})
        mongoose.connect(url).then(()=>{
            console.log("DataBaseConnection :Successful")
            })
    }
    catch(error){
        console.log(`DB Connection failure due to:${error}`)

    }
}
module.exports = {
    dbconnect
}

