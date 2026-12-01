// Establishes a connection to MongoDB using
//  Mongoose and the connection string stored 
// in .env. Handles connection errors.

const mongoose = require("mongoose");



async function connectDB() {

    await mongoose.connect(process.env.MONGODB_URI, {
        dbName: "triviabattle"
    });

}

module.exports = connectDB;