// Defines the Mongoose schema and model containing 
// the player's name, difficulty, score, total questions, 
// and date played.

const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema({
    playerName: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        required: true
    },
    score: {
        type: Number,
        required: true
    },
    totalQuestions: {
        type: Number,
        required: true
    },
    datePlayed: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Score", scoreSchema);