// 	Handles POST /results, receives submitted answers, 
// calculates the score using session data, saves the 
// result to MongoDB, and renders the results page.
const express = require('express');
const router = express.Router();

const Score = require('../models/Score')


router.get('/', (req, res) => {
  const results = req.session.results;

  if (!results) {
    res.redirect("/");
    return;
  } else {
    res.render("results", {
      results: results
    })
  }
})


router.post('/', async (req, res) => {
  const {playerName, difficulty, questions} = req.session;
  const {answers} = req.body || {};

  if (typeof playerName !== "string" ||  playerName.trim() === "" || (difficulty !== "easy" && difficulty !== "medium" && difficulty !== "hard") || !Array.isArray(questions) || questions.length !== 10) {
    res.redirect("/");
    return;
  } else {
    if (!Array.isArray(answers) || answers.length !== 10 || answers.some(answer => typeof answer !== "string") ||
        !questions.every((question, index) => question.answers.includes(answers[index]))) {
      res.status(400).send("Error: Invalid answers");
      return;
    } else {
      let score = 0;
      const answerReview = [];

      questions.forEach((question, index) => {
        const submittedAnswer = answers[index];
        const isCorrect = submittedAnswer === question.correctAnswer
        if (isCorrect) {
          score++;
        }
        answerReview.push({
          question: question.question,
          submittedAnswer: submittedAnswer,
          correctAnswer: question.correctAnswer,
          isCorrect: isCorrect
        })
      })

      try {
        await Score.create({
          playerName: playerName,
          difficulty: difficulty,
          score: score,
          totalQuestions: 10
        })
      } catch (error) {
        console.error(error);
        res.status(500).send("Error Saving Answers");
        return;
      }

      req.session.results = {
        playerName,
        difficulty,
        score,
        totalQuestions: questions.length,
        answerReview
      }
      
      delete req.session.questions;
      await new Promise((resolve, reject) => req.session.save(err => err ? reject(err) : resolve()));

      res.redirect(303, "/results");

    }
  }
})




module.exports = router;