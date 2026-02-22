const express = require("express");
const FoodController = require("../controllers/food-partner.controller");
const router = express.Router();


// Public partner details endpoint (mounted at /api/food-partner)
router.get("/:partnerId", FoodController.getFoodPartnerBypartnerId);

module.exports = router;