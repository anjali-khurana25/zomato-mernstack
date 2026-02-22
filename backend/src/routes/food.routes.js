const express = require("express");
const FoodController = require("../controllers/food.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require("multer");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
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