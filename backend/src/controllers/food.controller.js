const storageService = require('../services/storage.service');
const { v4: uuid } = require("uuid");
const foodModel = require('../models/food.model');
const FoodPartner = require('../models/foodpartner.model');
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');
const commentModel = require('../models/comment.model');


async function createFood(req, res) {
    try {

        if (!req.file) {
            return res.status(400).json({
                message: "Food video is required"
            });
        }
co
        const fileUploadResult = await storageService.uploadFile(
            req.file.buffer,
            uuid() + ".mp4"
        );

        const food = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            foodPartner: req.foodPartner._id
        });

        return res.status(201).json({
            message: "Food item created successfully",
            data: food
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Something went wrong"
        });
    }
}

async function getFoodItems(req, res) {
    try {
        // If partnerId query param is provided, return items for that partner
        if (req.query && req.query.partnerId) {
            const partnerId = req.query.partnerId;
            const foodItems = await foodModel.find({ foodPartner: partnerId });

            return res.status(200).json({
                message: "Food items for partner fetched successfully",
                foodItems
            });
        }

        const foodItems = await foodModel.find({});

        return res.status(200).json({
            message: "Food items fetched successfully",
            foodItems
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Something went wrong"
        });
    }
}

async function getFoodPartnerBypartnerId(req, res) {
    try {
        const partnerId = req.params.partnerId;
        if (!partnerId) {
            return res.status(400).json({ message: 'partnerId is required' });
        }

        const partner = await FoodPartner.findById(partnerId).select('-password');
        if (!partner) {
            return res.status(404).json({ message: 'Food partner not found' });
        }

        return res.status(200).json({
            message: 'Food partner fetched successfully',
            foodPartner: partner
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}

async function likeFood(req, res) {
    try {
        const userId = req.user._id;
        const { foodId } = req.body;

        if (!foodId) {
            return res.status(400).json({ message: 'foodId is required' });
        }

        const existingLike = await likeModel.findOne({ userId: userId, foodId: foodId });

        if (existingLike) {
            await existingLike.deleteOne();
            await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });
            return res.status(200).json({ message: 'Food unliked', liked: false });
        } else {
            await likeModel.create({ userId: userId, foodId: foodId });
            await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } });
            return res.status(200).json({ message: 'Food liked', liked: true });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}


async function saveFood(req, res) {
    try {
        const userId = req.user._id;
        const { foodId } = req.body;

        if (!foodId) {
            return res.status(400).json({ message: 'foodId is required' });
        }

        const existingSave = await saveModel.findOne({ user: userId, food: foodId });

        if (existingSave) {
            await existingSave.deleteOne();
            return res.status(200).json({ message: 'Food unsaved', saved: false });
        } else {
            await saveModel.create({ user: userId, food: foodId });
            return res.status(200).json({ message: 'Food saved', saved: true });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}

async function getSavedItems(req, res) {
    try {
        const userId = req.user._id;

        // Find all saved records for this user and populate the food details
        const savedRecords = await saveModel.find({ user: userId }).populate('food');

        // Extract the food items from the saved records
        const savedItems = savedRecords
            .filter(record => record.food) // filter out any null food references
            .map(record => record.food);

        return res.status(200).json({
            message: 'Saved items fetched successfully',
            savedItems
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}

// Add a comment
async function addComment(req, res) {
    try {
        const userId = req.user._id;
        const { foodId, text } = req.body;

        if (!foodId || !text) {
            return res.status(400).json({ message: 'foodId and text are required' });
        }

        const comment = await commentModel.create({ userId, foodId, text });
        await foodModel.findByIdAndUpdate(foodId, { $inc: { commentCount: 1 } });

        // Populate user info for response
        const populatedComment = await commentModel.findById(comment._id).populate('userId', 'name email');

        return res.status(201).json({ 
            message: 'Comment added', 
            comment: populatedComment 
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}

// Get comments for a food item
async function getComments(req, res) {
    try {
        const { foodId } = req.params;

        if (!foodId) {
            return res.status(400).json({ message: 'foodId is required' });
        }

        const comments = await commentModel
            .find({ foodId })
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: 'Comments fetched successfully',
            comments
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}

// Get current user profile
async function getUserProfile(req, res) {
    try {
        const userId = req.user._id;
        const user = req.user;

        // Get saved count
        const savedCount = await saveModel.countDocuments({ user: userId });
        
        // Get liked count
        const likedCount = await likeModel.countDocuments({ userId: userId });

        return res.status(200).json({
            message: 'User profile fetched successfully',
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt
            },
            stats: {
                savedCount,
                likedCount
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}
        
   

module.exports = {
    createFood,
    getFoodItems,
    getFoodPartnerBypartnerId,
    likeFood,
    saveFood,
    getSavedItems,
    addComment,
    getComments,
    getUserProfile
};