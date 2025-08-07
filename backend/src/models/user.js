// backend/src/models/user.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    ratings: {
        type: [Number],
        default: []
    },
    avatar: {
        type: String,
        default: ''
    },
    publications: [
        {
            image: { type: String, required: true },
            description: { type: String, required: true },
            createdAt: { type: Date, default: Date.now },
            ratings: [{
                value: { type: Number, required: true },
                by: { type: String, required: true } // username of rater
            }]
        }
    ],
    followers: [{ type: String, ref: 'User' }], // usernames of followers
    following: [{ type: String, ref: 'User' }], // usernames this user follows
}, { timestamps: true });

userSchema.methods.calculateRating = function() {
    if (this.ratings.length === 0) return 0;
    const sum = this.ratings.reduce((a, b) => a + b, 0);
    return sum / this.ratings.length;
};

const User = mongoose.model('User', userSchema);

module.exports = User;