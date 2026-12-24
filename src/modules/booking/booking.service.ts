import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";

const createBooking = async (payload: any, userId: number) => {
  const { event_id, tickets_booked } = payload;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const eventResult = await client.query(
      "SELECT * FROM events WHERE id = $1 FOR UPDATE",
      [event_id]
    );

    if (eventResult.rows.length === 0) {
      throw new AppError("Event not found", 404);
    }

    const event = eventResult.rows[0];

    if (event.organizer_id === userId) {
      throw new AppError("Organizers cannot book tickets for their own events", 403);
    }

    if (new Date(event.date) < new Date()) {
      throw new AppError("This event has already passed", 400);
    }

    if (event.available_seats < tickets_booked) {
      throw new AppError("Insufficient available seats for this event", 400);
    }

    const totalPrice = (Number(event.price) * tickets_booked).toFixed(2);

    await client.query(
      "UPDATE events SET available_seats = available_seats - $1, updated_at = NOW() WHERE id = $2",
      [tickets_booked, event_id]
    );

    const bookingResult = await client.query(
      `INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
       VALUES ($1, $2, $3, $4, 'confirmed')
       RETURNING *`,
      [event_id, userId, tickets_booked, totalPrice]
    );

    await client.query("COMMIT");

    return bookingResult.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const bookingService = {
  createBooking,
};