// controllers/userController.js

import User from "./model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"; 
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
        data: null,
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });


    res.status(201).json({
      message: "User registered successfully",
      data: {
        user,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};



export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        data: null,
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
        data: null,
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      message: "Login successful",
      data: {
        user,
        token,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};