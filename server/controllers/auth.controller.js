import User from "../models/user.model.js";
import pkg from "jsonwebtoken";
const { sign } = pkg;
import { hashPassword } from "../utils/authHelper.js";

export const googleSignIn = async (req, res) => {
  try {
    const { email, username, avatar } = req.body;

    if (!email || !username || !avatar) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    let isNewUser = false;

    if (!user) {
      const generatePassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await hashPassword(generatePassword);

      user = new User({
        username: username.split(" ").join("").toLowerCase(),
        email,
        password: hashedPassword,
        avatar
      });

      await user.save();
      isNewUser = true;
    }

    const token = sign({ id: user._id }, process.env.JWT_SECRET);

    const { password: _pass, ...rest } = user._doc;
    const userWithToken = { ...rest, token };

    return res.status(200).json({
      user: userWithToken,
      message: isNewUser ? "New user created successfully!" : "Login Successful!"
    });

  } catch (error) {
    console.error("Error in googleSignIn:", error);
    return res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};
