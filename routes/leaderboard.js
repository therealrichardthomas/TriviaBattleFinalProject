// 	Handles GET /leaderboard, retrieves the top 10 scores 
// from MongoDB, and renders the leaderboard page.

const express = require("express");
const router = express.Router();
const Score = require("../models/Score");

router.get("/", async (req, res, next) => {
    try {
        const scores = await Score.find()
            .sort({ score: -1, datePlayed: 1 })
            .limit(10);

        res.render("leaderboard", { scores });
    } catch (error) {
        console.error("Error retrieving leaderboard:", error);
        next(error);
    }
});

module.exports = router;