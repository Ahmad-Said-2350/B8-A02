import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";
const createBooking = async (payload, userId) => {
    const { event_id, tickets_booked } = payload;
    const client = await pool.connect();
    try {
        await client.query("BEGIN");
        const eventResult = await client.query("SELECT * FROM events WHERE id = $1 FOR UPDATE", [event_id]);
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
        await client.query("UPDATE events SET available_seats = available_seats - $1, updated_at = NOW() WHERE id = $2", [tickets_booked, event_id]);
        const bookingResult = await client.query(`INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
      VALUES ($1, $2, $3, $4, 'confirmed')
       RETURNING *`, [event_id, userId, tickets_booked, totalPrice]);
        await client.query("COMMIT");
        return bookingResult.rows[0];
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
    }
};
const getMyBookings = async (userId) => {
    const result = await pool.query(`SELECT
      b.id,
      .tickets_booked,
      b.total_price,
      b.status,
      b.created_at,
      e.id AS event_id,
      e.title AS event_title,
      e.date AS event_date,
      e.location AS event_location
      FROM bookings b
      JOIN events e ON e.id = b.event_id
      WHERE b.attendee_id = $1
      ORDER BY b.created_at DESC`, [userId]);
    return result.rows.map((row) => ({
        id: row.id,
        event: {
            id: row.event_id,
            title: row.event_title,
            date: row.event_date,
            location: row.event_location,
        },
        tickets_booked: row.tickets_booked,
        total_price: row.total_price,
        status: row.status,
        created_at: row.created_at,
    }));
};
const cancelBooking = async (bookingId, userId) => {
    const client = await pool.connect();
    try {
        await client.query("BEGIN");
        const bookingResult = await client.query("SELECT * FROM bookings WHERE id = $1 FOR UPDATE", [bookingId]);
        if (bookingResult.rows.length === 0) {
            throw new AppError("Booking not found", 404);
        }
        const booking = bookingResult.rows[0];
        if (booking.attendee_id !== userId) {
            throw new AppError("You are not allowed to cancel this booking", 403);
        }
        if (booking.status === "cancelled") {
            throw new AppError("Booking is already cancelled", 409);
        }
        const eventResult = await client.query("SELECT * FROM events WHERE id = $1 FOR UPDATE", [booking.event_id]);
        const event = eventResult.rows[0];
        if (new Date(event.date) < new Date()) {
            throw new AppError("Cannot cancel a booking after the event has started", 400);
        }
        const updatedBooking = await client.query("UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = $1 RETURNING *", [bookingId]);
        await client.query("UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2", [booking.tickets_booked, booking.event_id]);
        await client.query("COMMIT");
        return updatedBooking.rows[0];
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
    }
};
export const bookingService = {
    createBooking,
    getMyBookings,
    cancelBooking,
};
//# sourceMappingURL=booking.service.js.map