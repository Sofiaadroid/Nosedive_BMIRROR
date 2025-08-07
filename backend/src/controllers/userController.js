// Rate a publication (add star rating, only once per user)
exports.ratePublication = async (req, res) => {
    const { username, pubIndex, rating, rater } = req.body;
    const parsedRating = Number(rating);
    if (!username || isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5 || pubIndex === undefined || !rater) {
        return res.status(400).json({ message: 'Datos inválidos para calificar publicación.' });
    }
    try {
        const user = await User.findOne({ username });
        if (!user || !user.publications || !user.publications[pubIndex]) {
            return res.status(404).json({ message: 'Publicación no encontrada' });
        }
        // Prevenir que el mismo usuario califique dos veces
        const alreadyRated = user.publications[pubIndex].ratings.some(r => r.by === rater);
        if (alreadyRated) {
            return res.status(400).json({ message: 'Ya calificaste esta publicación.' });
        }
        user.publications[pubIndex].ratings.push({ value: parsedRating, by: rater });
        // También agregar el rating a la calificación general del usuario
        user.ratings.push(parsedRating);
        await user.save();
        res.status(200).json({ message: 'Calificación agregada', publication: user.publications[pubIndex], user });
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor', error });
    }
};
// Follow a user
exports.followUser = async (req, res) => {
    const { follower, followee } = req.body; // follower: quien sigue, followee: a quien siguen
    if (!follower || !followee || follower === followee) {
        return res.status(400).json({ message: 'Datos inválidos para seguir.' });
    }
    try {
        const userToFollow = await User.findOne({ username: followee });
        const userFollower = await User.findOne({ username: follower });
        if (!userToFollow || !userFollower) return res.status(404).json({ message: 'Usuario no encontrado' });
        // No duplicar follows
        if (!userToFollow.followers.includes(follower)) {
            userToFollow.followers.push(follower);
            await userToFollow.save();
        }
        if (!userFollower.following.includes(followee)) {
            userFollower.following.push(followee);
            await userFollower.save();
        }
        res.status(200).json({ message: 'Ahora sigues a ' + followee });
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor', error });
    }
};

// Unfollow a user
exports.unfollowUser = async (req, res) => {
    const { follower, followee } = req.body;
    if (!follower || !followee || follower === followee) {
        return res.status(400).json({ message: 'Datos inválidos para dejar de seguir.' });
    }
    try {
        const userToUnfollow = await User.findOne({ username: followee });
        const userFollower = await User.findOne({ username: follower });
        if (!userToUnfollow || !userFollower) return res.status(404).json({ message: 'Usuario no encontrado' });
        userToUnfollow.followers = userToUnfollow.followers.filter(u => u !== follower);
        await userToUnfollow.save();
        userFollower.following = userFollower.following.filter(u => u !== followee);
        await userFollower.save();
        res.status(200).json({ message: 'Has dejado de seguir a ' + followee });
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor', error });
    }
};
// Add a publication to a user
exports.addPublication = async (req, res) => {
    const { username, image, description } = req.body;
    if (!image || !description) {
        return res.status(400).json({ message: 'Imagen y descripción requeridas' });
    }
    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
        user.publications.push({ image, description });
        await user.save();
        res.status(201).json({ message: 'Publicación agregada', publications: user.publications });
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor', error });
    }
};

// Get all publications for a user
exports.getPublications = async (req, res) => {
    const { username } = req.params;
    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.status(200).json({ publications: user.publications });
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor', error });
    }
};
// backend/src/controllers/userController.js

const User = require('../models/user');

// Handle user login
exports.loginUser = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Create a new user
exports.createUser = async (req, res) => {
    const { username, password, role, avatar } = req.body;
    try {
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const newUser = new User({ username, password, role, avatar });
        await newUser.save();
        res.status(201).json({ user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Fetch all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Fetch user data
exports.getUserData = async (req, res) => {
    const { username } = req.params;
    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Rate a user
exports.rateUser = async (req, res) => {
    const { username, rating } = req.body;
    // Validar rating
    const parsedRating = Number(rating);
    if (!username || isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
        return res.status(400).json({ message: 'Datos de calificación inválidos. El rating debe ser un número entre 1 y 5.' });
    }
    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ message: 'User not found' });
        user.ratings.push(parsedRating);
        await user.save();
        res.status(200).json({ message: 'Rating added', user });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Update user avatar
exports.updateAvatar = async (req, res) => {
    const { username, avatar } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { username },
            { avatar },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json({ user });
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor', error });
    }
};