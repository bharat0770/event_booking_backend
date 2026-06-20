// routes/userRoutes.js

import express from "express";
import { createEvent, eventDetail, listAllEvents } from "./controller.js";
import { authenticateUser } from "../middleware/userAuthentication.js";

const router = express.Router();
router.post("/create", authenticateUser,createEvent); 
router.get("/all", authenticateUser,listAllEvents);
router.get("/:id", authenticateUser,eventDetail);

export default router;