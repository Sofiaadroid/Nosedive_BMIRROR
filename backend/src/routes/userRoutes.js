// backend/src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Rate a publication (stars)
router.post('/rate-publication', userController.ratePublication);

// Follow a user
router.post('/follow', userController.followUser);

// Unfollow a user
router.post('/unfollow', userController.unfollowUser);
// Add publication to user
router.post('/publication', userController.addPublication);

// Get all publications for a user
router.get('/:username/publications', userController.getPublications);

// User login route
router.post('/login', userController.loginUser);

// User creation route
router.post('/create', userController.createUser);

// Fetch all users route
router.get('/all', userController.getAllUsers);

// Fetch user data route
router.get('/:username', userController.getUserData);

// Rate a user route
router.post('/rate', userController.rateUser);

// Update user avatar route
router.put('/avatar', userController.updateAvatar);

// Export the router
module.exports = router;