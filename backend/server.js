require('dotenv').config(); //load env environment variables from .env file

const app = require("./src/app"); //import the express app from src/app.js
const connectDB = require("./src/db/db");//import the connectDB function to connect to the database

connectDB(); //connect to the database

app.listen(process.env.PORT || 3000, () => {  //start the server on the specified port or default to 3000 and log a message to the console  
  console.log(`🚀 Server running on port ${process.env.PORT || 3000}`); //log a message to the console when the server is running
});