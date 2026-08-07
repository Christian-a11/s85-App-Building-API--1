const bcrypt = require("bcryptjs");
const Workout = require("../model/Workout");
const auth = require("../auth");
const { errorHandler } = require("../auth");

module.exports.addWorkout = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, duration } = req.body;
    const workout = await Workout.create({
      name,
      duration,
      userId,
    });
    return res.status(201).json(workout);
  } catch (err) {
    errorHandler(err, req, res);
  }
};

module.exports.getMyWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.user.id });
    return res.status(200).json(workouts);
  } catch (err) {
    errorHandler(err, req, res);
  }
};

module.exports.updateWorkout = async (req, res) => {
  try {
    const workoutId = req.params.id;
    const { name, duration } = req.body;
    const workout = await Workout.findByIdAndUpdate(
      workoutId,
      { name, duration },
      { returnDocument: "after" },
    );
    return res.status(200).json({
      message: "Workout updated successfully",
      updatedWorkout: workout,
    });
  } catch (err) {
    errorHandler(err, req, res);
  }
};

module.exports.deleteWorkout = async (req, res) => {
  try {
    const workoutId = req.params.id;
    const workout = await Workout.findByIdAndDelete(workoutId);
    return res.status(200).json({
      message: "Workout deleted successfully",
    });
  } catch (err) {
    errorHandler(err, req, res);
  }
};

module.exports.completeWorkoutStatus = async (req, res) => {
  try {
    const workoutId = req.params.id;
    const { status } = req.body;
    const workout = await Workout.findByIdAndUpdate(
      workoutId,
      { status },
      { returnDocument: "after" },
    );
    return res.status(200).json({
      message: "Workout status updated successfully",
      updatedWorkout: workout,
    });
  } catch (err) {
    errorHandler(err, req, res);
  }
};
