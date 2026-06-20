// routes/userRoutes.js

import express from "express";
import {
  register,
  login,
} from "./controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
// router.get("/profile/:id", getProfile);

export default router;