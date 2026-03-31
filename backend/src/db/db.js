const mongoose = require("mongoose");//import the mongoose module to connect to the MongoDB database

function connectDB() {
    mongoose.connect(process.env.MONGODB_URI)//connect to the MongoDB database using the connection string specified in the MONGODB_URI environment variable
    .then(()=>{
        console.log("MongoDB connected")
    })
    .catch((err)=>{
        console.log("MongoDB connected error:",err);
    })
}
module.exports = connectDB;