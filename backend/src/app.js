const express = require("express");//import the express module to create an express application
const cookieParser = require("cookie-parser");//import the cookie-parser module to parse cookies in incoming requests

const authRoutes = require("./routes/auth.routes"); //import the auth routes to handle authentication-related requests
const foodRoutes = require("./routes/food.routes");//import the food routes to handle food-related requests
const cors=require("cors");//import the cors module to enable Cross-Origin Resource Sharing (CORS) for the server
const foodPartnerRoutes = require("./routes/food-partner.routes");//import the food partner routes to handle food partner-related requests

const app = express(); //create an instance of the express application

app.use(express.json());//use the express.json() middleware to parse incoming JSON requests and make the data available in req.body
app.use(cookieParser());//use the cookieParser() middleware to parse cookies in incoming requests and make them available in req.cookies
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

// mount auth routes
app.use("/api", authRoutes);

// mount food routes
app.use("/api/food", foodRoutes); //base path+routh file=url for example: http://localhost:3000/api/food
app.use("/api/food-partner", foodPartnerRoutes);

module.exports = app;