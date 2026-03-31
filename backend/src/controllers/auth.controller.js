const User = require("../models/user.model"); //create a user model to interact with the users collection in the database
const FoodPartner = require("../models/foodpartner.model"); //create a food partner model to interact with the food partners collection in the database
const bcrypt = require("bcryptjs");//import the bcryptjs module to hash passwords and compare hashed passwords for authentication
const jwt = require("jsonwebtoken");//import the jsonwebtoken module to create and verify JSON Web Tokens (JWT) for authentication and authorization


// ================= USER REGISTER =================
const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10); //hash the password using bcrypt with a salt round of 10

    const user = await User.create({ //create a new user in the database with the provided details and the hashed password
      firstName,
      lastName,
      email,
      password: hashedPassword
    });

    const token = jwt.sign(
      { id: user._id, role: "user" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};


// ================= USER LOGIN =================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { id: user._id, role: "user" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};


// ================= USER LOGOUT =================
const logoutUser = (req, res) => {
  res.clearCookie("token");

  res.status(200).json({
    message: "User logout successful"
  });
};


// ================= FOOD PARTNER REGISTER =================
const registerFoodPartner = async (req, res) => {
  try {
    const { name, contactName, phone, address, email, password } = req.body;

    if (!name || !contactName || !phone || !address || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await FoodPartner.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Food partner already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await FoodPartner.create({
      name,
      contactName,
      phone,
      address,
      email,
      password: hashedPassword
    });

    const token = jwt.sign(
      { id: foodPartner._id, role: "foodPartner" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });

    res.status(201).json({
      message: "Food partner registered successfully",
      foodPartner: {
        id: foodPartner._id,
        name: foodPartner.name,
        contactName: foodPartner.contactName,
        phone: foodPartner.phone,
        address: foodPartner.address,
        email: foodPartner.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// ================= FOOD PARTNER LOGIN =================
const loginFoodPartner = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const foodPartner = await FoodPartner.findOne({ email });
    if (!foodPartner) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: foodPartner._id, role: "foodPartner" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });

    res.status(200).json({
      message: "Login successful",
      foodPartner: {
        id: foodPartner._id,
        name: foodPartner.name,
        contactName: foodPartner.contactName,
        phone: foodPartner.phone,
        address: foodPartner.address,
        email: foodPartner.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// ================= FOOD PARTNER LOGOUT =================
const logoutFoodPartner = (req, res) => {
  res.clearCookie("token");

  res.status(200).json({
    message: "Food partner logout successful"
  });
};


// ================= EXPORT =================
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner
};