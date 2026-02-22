const foodPartnerModel = require("../models/foodpartner.model");

async function getFoodPartnerBypartnerId(req, res) {
  try {
    const { partnerId } = req.params;
    console.log(`[food-partner.controller] getFoodPartnerBypartnerId called with partnerId=${partnerId}`);

    if (!partnerId) {
      console.warn('[food-partner.controller] missing partnerId in request')
      return res.status(400).json({ message: "partnerId is required" });
    }

    const foodPartner = await foodPartnerModel.findById(partnerId).select('-password');
    console.log('[food-partner.controller] db lookup result:', !!foodPartner);

    if (!foodPartner) {
      return res.status(404).json({ message: `Food Partner not found for id ${partnerId}` });
    }

    res.status(200).json({ message: "Food Partner retrieved successfully", foodPartner });

  } catch (error) {
    console.error('[food-partner.controller] error fetching partner:', error);
    res.status(500).json({ message: "Server error fetching partner", error: error.message });
  }
}

module.exports = { getFoodPartnerBypartnerId };