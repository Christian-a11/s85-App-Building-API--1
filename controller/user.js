const bcrypt = require("bcryptjs");
const User = require("../model/User");
const auth = require("../auth");
const { errorHandler } = require("../auth");

module.exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists.",
      });
    }
    const user = await User.create({
      email,
      password: bcrypt.hashSync(password, 10),
    });
    return res.status(201).json({ message: "Registered successfully." });
  } catch (err) {
    errorHandler(err, req, res);
  }
};

module.exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    const isPasswordCorrect = bcrypt.compareSync(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const access = auth.createAccessToken(user);

    return res.status(200).json({
      access,
    });
  } catch (err) {
    errorHandler(err, req, res);
  }
};

module.exports.getDetails = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    return res.status(200).json(user);
  } catch (err) {
    errorHandler(err, req, res);
  }
};
