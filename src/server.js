// server.js

import express from "express";
import mongoose from "mongoose";
import { config } from "dotenv";
import eventRoutes from "./event/routes.js";
import reservationRoutes from "./reservation/routes.js";
import userRoutes from "./user/routes.js";
import seatRoutes from "./seats/routes.js"
import cors from "cors"; 
config();
const app = express();

app.use(cors())
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/event", eventRoutes);
app.use("/api/v1/seat", seatRoutes); 
app.use("/api/v1/reservation", reservationRoutes);
app.use("/api/v1/user", userRoutes);

// Routes
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Server Running",
  });
});

// Database Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error(err);
  });

