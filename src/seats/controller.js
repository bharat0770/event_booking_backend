// controllers/userController.js

import Reservation from "../reservation/model.js";
import Seat from "./model.js";



export const allSeats = async (req, res) => {
  try {
    const { eventId } = req.body;

    // Get only active reservations
    const activeReservations = await Reservation.find({
      eventId,
      expiresAt: { $gt: new Date() }
    });

    // Build set of currently reserved seat numbers
    const activeReservedSeats = new Set();
    
    activeReservations.forEach((reservation) => {
      reservation.seatNumbers.forEach((seatNumber) => {
        activeReservedSeats.add(seatNumber);
      });
    });

    // Find seats marked reserved
    const reservedSeats = await Seat.find({
      eventId,
      status: "reserved"
    });

    // Release stale reserved seats
    for (const seat of reservedSeats) {
      if (!activeReservedSeats.has(seat.seatNumber)) {
        seat.status = "available";
        await seat.save();
      }
    }

    // Fetch updated seats
    const allSeats = await Seat.find({ eventId });

    // Sort A1,A2...A10,B1...
    allSeats.sort((a, b) => {
      const rowA = a.seatNumber.match(/[A-Z]+/)[0];
      const rowB = b.seatNumber.match(/[A-Z]+/)[0];

      const numA = parseInt(a.seatNumber.match(/\d+/)[0]);
      const numB = parseInt(b.seatNumber.match(/\d+/)[0]);

      if (rowA !== rowB) {
        return rowA.localeCompare(rowB);
      }

      return numA - numB;
    });

    return res.status(200).json({
      data: allSeats,
      message: "Seats fetched successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
      data: null
    });
  }
};