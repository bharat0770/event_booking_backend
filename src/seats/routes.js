// routes/userRoutes.js

import express from "express";
import { allSeats } from "./controller.js";
import { authenticateUser } from "../middleware/userAuthentication.js";

const router = express.Router();

router.post("/list/all", authenticateUser,allSeats);

export default router;