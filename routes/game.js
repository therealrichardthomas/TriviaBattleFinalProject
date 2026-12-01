// Handles POST /game, receives the player's name and difficulty, 
// retrieves questions through the API service, stores game 
// information in the session, and renders the game page.

const express = require('express');
const { getQuestions } = require('../services/triviaAPI');
const router = express.Router();

// Mount this router at /game in app.js.
router.post('/', async (req, res, next) => {
    const { playerName, difficulty } = req.body || {};
    const renderError = (status, message) => res.status(status).render('game', {
        error: message, playerName: '', difficulty: '', questions: []
    });
    if (typeof playerName !== 'string' || !playerName.trim() || playerName.trim().length > 80 ||
        !['easy', 'medium', 'hard'].includes(difficulty)) {
        return renderError(400, 'Enter a player name (1–80 characters) and select a valid difficulty.');
    }
    try {
        const questions = await getQuestions(difficulty);
        // Richard's results route reads these server-side values.
        req.session.playerName = playerName.trim();
        req.session.difficulty = difficulty;
        req.session.questions = questions;
        delete req.session.results; // clears results from previous game

        await new Promise((resolve, reject) => req.session.save(err => err ? reject(err) : resolve()));
        return res.render('game', {
            error: null,
            playerName: req.session.playerName,
            difficulty,
            questions: questions.map(({ question, answers }) => ({ question, answers }))
        });
    } catch (error) {
        return renderError(503, error.message);
    }
});

module.exports = router;