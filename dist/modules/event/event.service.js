import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";
const createEvent = async (payload, organizerId) => {
    const { title, description, category, date, location, total_seats, price } = payload;
    const result = await pool.query(`INSERT INTO events
      (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
     VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
     RETURNING *`, [title, description, category, date, location, total_seats, price, organizerId]);
    return result.rows[0];
};
const getAllEvents = async (search) => {
    if (search) {
        const result = await pool.query(`SELECT * FROM events
       WHERE title ILIKE $1 OR description ILIKE $1
       ORDER BY created_at DESC`, [`%${search}%`]);
        return result.rows;
    }
    const result = await pool.query("SELECT * FROM events ORDER BY created_at DESC");
    return result.rows;
};
const getEventById = async (id) => {
    const eventResult = await pool.query("SELECT * FROM events WHERE id = $1", [id]);
    if (eventResult.rows.length === 0) {
        throw new AppError("Event not found", 404);
    }
    const event = eventResult.rows[0];
    const organizerResult = await pool.query("SELECT id, name, email FROM users WHERE id = $1", [event.organizer_id]);
    return {
        id: event.id,
        title: event.title,
        description: event.description,
        category: event.category,
        date: event.date,
        location: event.location,
        total_seats: event.total_seats,
        available_seats: event.available_seats,
        price: event.price,
        organizer_id: event.organizer_id,
        organizer: organizerResult.rows[0],
        created_at: event.created_at,
        updated_at: event.updated_at,
    };
};
const updateEvent = async (id, userId, payload) => {
    const eventResult = await pool.query("SELECT * FROM events WHERE id = $1", [id]);
    if (eventResult.rows.length === 0) {
        throw new AppError("Event not found", 404);
    }
    const event = eventResult.rows[0];
    if (event.organizer_id !== userId) {
        throw new AppError("You are not allowed to update this event", 403);
    }
    const allowedFields = [
        "title",
        "description",
        "category",
        "date",
        "location",
        "total_seats",
        "price",
    ];
    const setParts = [];
    const values = [];
    for (const field of allowedFields) {
        if (payload[field] !== undefined) {
            values.push(payload[field]);
            setParts.push(`${field} = $${values.length}`);
        }
    }
    if (payload.total_seats !== undefined) {
        const soldResult = await pool.query(`SELECT COALESCE(SUM(tickets_booked), 0) AS sold
       FROM bookings
       WHERE event_id = $1 AND status = 'confirmed'`, [id]);
        const sold = Number(soldResult.rows[0].sold);
        const newAvailable = payload.total_seats - sold;
        if (newAvailable < 0) {
            throw new AppError("Total seats cannot be less than tickets already sold", 400);
        }
        values.push(newAvailable);
        setParts.push(`available_seats = $${values.length}`);
    }
    setParts.push("updated_at = NOW()");
    values.push(id);
    const result = await pool.query(`UPDATE events SET ${setParts.join(", ")} WHERE id = $${values.length} RETURNING *`, values);
    return result.rows[0];
};
const deleteEvent = async (id, userId) => {
    const eventResult = await pool.query("SELECT * FROM events WHERE id = $1", [id]);
    if (eventResult.rows.length === 0) {
        throw new AppError("Event not found", 404);
    }
    if (eventResult.rows[0].organizer_id !== userId) {
        throw new AppError("You are not allowed to delete this event", 403);
    }
    const confirmedResult = await pool.query("SELECT id FROM bookings WHERE event_id = $1 AND status = 'confirmed' LIMIT 1", [id]);
    if (confirmedResult.rows.length > 0) {
        throw new AppError("Cannot delete an event that has confirmed bookings", 400);
    }
    await pool.query("DELETE FROM events WHERE id = $1", [id]);
};
export const eventService = {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent,
};
//# sourceMappingURL=event.service.js.map