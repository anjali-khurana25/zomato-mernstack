const express = require("express");
const FoodController = require("../controllers/food.controller");//import the FoodController to handle food-related requests and define the logic for each route
const authMiddleware = require("../middlewares/auth.middleware");//import the authMiddleware to protect certain routes and ensure that only authenticated users or food partners can access them
const multer = require("multer");//import the multer module to handle file uploads, specifically for uploading food videos

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),// Store uploaded videos in memory
});

// Create Food (Food Partner only)
router.post(
  "/",
  authMiddleware.authFoodPartnerMiddleware,
  upload.single("video"),
  FoodController.createFood
);

// Get Food (public)
router.get(
  "/",
  FoodController.getFoodItems
);

router.post('/like', authMiddleware.authUserMiddleware, FoodController.likeFood);
  
router.post('/save', authMiddleware.authUserMiddleware, FoodController.saveFood);

// Get saved items for current user
router.get('/saved', authMiddleware.authUserMiddleware, FoodController.getSavedItems);

// Comments
router.post('/comment', authMiddleware.authUserMiddleware, FoodController.addComment);
router.get('/comments/:foodId', FoodController.getComments);

// User profile
router.get('/user/profile', authMiddleware.authUserMiddleware, FoodController.getUserProfile);


module.exports = router;