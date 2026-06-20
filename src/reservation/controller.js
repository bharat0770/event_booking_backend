// controllers/userController.js

import mongoose from "mongoose";
import Seat from "../seats/model.js";
import Reservation from "./model.js";

export const createReservation = async (req, res) => {
  const {seatIds, eventId, seatNumbers} = req.body;
  const {id} = req.user;
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const availableSeats = await Seat.find({
      _id: { $in: seatIds },
      eventId,
      status: "available"
    }).session(session);

    if (availableSeats.length !== seatIds.length) {
      throw new Error("Some seats are unavailable");
    }

    await Seat.updateMany(
      {
        _id: { $in: seatIds },
        status: "available"
      },
      {
        status: "reserved"
      },
      { session }
    );

    const reservation = await Reservation.create(
      [{
        userId : id,
        eventId,
        seatNumbers,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000)
      }],
      { session }
    );

    await session.commitTransaction();

    return res.status(201).json({
      message: "Reserved successfully",
      data: reservation
    });

  } catch (error) {

    await session.abortTransaction();

    return res.status(400).json({
      message: error.message
    });

  } finally {
    session.endSession();
  }
};
export const reservationDetails = async (req, res) => {
  try {
    const {reservationId} =req.body; 

    const reservation = await Reservation.findById(reservationId); 
    res.status(200).json({
      data : reservation, 
      message : "reservation details fetched successfully", 
    })
  } catch (error) {
    res.status(400).json({
      message : "error in getting reservation details" 
    })
  }
}
export const confirmBooking = async (req, res) => {
  try {
    const { reservationId } = req.body;

    const reservation = await Reservation.findById(reservationId);
     
    if (!reservation) {
      return res.status(404).json({
        message: "Reservation not found",
        data: null,
      });
    }

    if (reservation.expiresAt < new Date()) {
      return res.status(400).json({
        message: "Reservation expired",
        data: null,
      });
    }

    const seats = await Seat.updateMany(
      {
        eventId: reservation.eventId,
        seatNumber: {
          $in: reservation.seatNumbers,
        },
      },
      {
        status: "booked",
      }
    );
  
    await Reservation.findByIdAndDelete(
      reservation._id
    );

    return res.status(200).json({
      message: "Booking confirmed successfully",
      data: reservation,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};



