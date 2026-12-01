// Handles GET / and renders the home page.
const express = require('express');
const router = express.Router();


router.get("/", (req, res) => {
  res.render("index", {
    error: null
  })
})


module.exports = router;