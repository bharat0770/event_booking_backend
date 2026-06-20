import Seat from "../seats/model.js";
import Event from "./model.js";


export const createEvent = async (req, res) => {
  try {
    const {
      name,
      venue,
      eventDateTime,
      totalSeats,
      images
    } = req.body;

    const event = await Event.create({
      name,
      venue,
      eventDateTime,
      totalSeats,
      images
    });

    const seatsPerRow = 10;
    const rowCount = Math.ceil(totalSeats / seatsPerRow);

    let seatCounter = 0;
    const seats = [];

    for (let row = 0; row < rowCount; row++) {
      const rowLetter = String.fromCharCode(65 + row);

      for (let col = 1; col <= seatsPerRow; col++) {
        if (seatCounter >= totalSeats) break;

        seats.push({
          eventId: event._id,
          seatNumber: `${rowLetter}${col}`,
          status: "available",
        });

        seatCounter++;
      }
    }
    await Seat.insertMany(seats);
    return res.status(201).json({
      message: "Event created successfully",
      data: event,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};
export const listAllEvents = async (req, res) => {
  try {
    const events = await Event.find();

    return res.status(200).json({
      data: events,
      message: "Events fetched successfully",
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: error.message,
    });
  }
};


export const eventDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({
        data: null,
        message: "Event not found",
      });
    }

    return res.status(200).json({
      data: event,
      message: "Event fetched successfully",
    });

  } catch (error) {
    return res.status(500).json({
      data: null,
      message: error.message,
    });
  }
};