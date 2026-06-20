// routes/userRoutes.js

import express from "express";
import {confirmBooking, createReservation, reservationDetails} from "./controller.js"
import { authenticateUser } from "../middleware/userAuthentication.js";
const router = express.Router();



router.post("/create", authenticateUser,createReservation);
router.post("/booking/confirm", authenticateUser,confirmBooking);
router.post("/detail", authenticateUser,reservationDetails); 
export default router;