// 	Main entry point. Initializes Express, configures 
// middleware, EJS, static files, and sessions, registers 
// routers, connects to MongoDB, and starts the server.
require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session')

const connectDB = require('./config/db')

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
      secret: process.env.SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
      cookie: {
          httpOnly: true,
          maxAge: 60 * 60 * 1000
      }
  })
);

// routes
const indexRouter = require("./routes/index");
const resultsRouter = require("./routes/results");
// const leaderboardRouter = require("./routes/leaderboard");

app.use("/", indexRouter);
app.use("/results", resultsRouter);
// app.use("/leaderboard", leaderboardRouter);

// const gameRouter = require("./routes/game");
// app.use("/game", gameRouter);


// Connect to MongoDB before starting server
async function startServer() {
  try {
      await connectDB();

      app.listen(PORT, () => {
          console.log(`Server running at http://localhost:${PORT}`);
      });
  } catch (error) {
      console.error("Failed to start server:", error);
      process.exit(1);
  }
}

startServer();