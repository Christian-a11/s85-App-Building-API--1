require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./route/user");
const workoutRoutes = require("./route/workout");

const app = express();

mongoose.connect(process.env.MONGODB_STRING);

let db = mongoose.connection;

db.on("error", console.error.bind(console, "connection error"));
db.once("open", () => console.log("We're connected to the cloud database"));

app.use(cors());

app.use(express.json());

// Routes
app.use("/users", userRoutes);
app.use("/workouts", workoutRoutes);
// Server
if (require.main === module) {
  app.listen(process.env.PORT, () =>
    console.log(`Server is running at port ${process.env.PORT}`),
  );
}

module.exports = { app, mongoose };
