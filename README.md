#  EventHive API

Event & ticket booking backend built with **Node.js, TypeScript, Express 5 and PostgreSQL** (raw SQL with `pg`, no ORM). It supports role-based access (attendee, organizer), event management, seat-based ticket booking and cancellation.

##  Links

- **Live URL:** <https://b8-a02.vercel.app/>
- **GitHub:** <https://github.com/Ahmad-Said-2350/B8-A02>
- **Interview Video:** <https://drive.google.com/file/d/1plPbSLvMvr2fCUdbQewj5vFfJ1KKGor_/view?usp=sharing>

##  Tech Stack

Node.js (22/24), TypeScript (strict), Express 5, PostgreSQL (`pg` Pool), bcrypt, jsonwebtoken, Zod.

##  Project Structure

```text
src/
├── app.ts
├── server.ts
├── config/        (env.ts, db.ts)
├── middleware/    (auth.middleware.ts, error.middleware.ts, validate.middleware.ts)
├── utils/         (AppError.ts, sendResponse.ts)
├── types/         (express.d.ts)
└── modules/
    ├── auth/      (route, controller, service, validation)
    ├── event/
    └── booking/
```

##  Setup

```bash
git clone <repo-url>
cd eventhive-api
npm install
cp .env.example .env     # then fill in real values
npm run dev              # development
npm run build && npm start   # production
```
Tables are created automatically on server start.

### Environment Variables (`.env.example`)

```env
PORT=5000
DATABASE_URL=postgresql://user:password@host:5432/dbname
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

##  Authentication

Send the token in the `Authorization` header. Both formats work:
`Authorization: Bearer <JWT_TOKEN>` or `Authorization: <JWT_TOKEN>`.

##  API Endpoints

Base path: `/api/v1`. Success shape: `{ "success": true, "message": "...", "data": ... }`.
Error shape: `{ "success": false, "message": "...", "errors": [{ "field": "...", "message": "..." }] }`.

### Auth

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/signup` | Public |
| POST | `/auth/login` | Public |

**Signup body:** `{ "name": "Sarah Connor", "email": "sarah@eventhive.com", "password": "securePassword123", "role": "organizer" }` (`role` optional, default `attendee`). Errors: 400, 409.

**Login body:** `{ "email": "sarah@eventhive.com", "password": "securePassword123" }`. Returns `token` and `user`. Errors: 400, 401.

### Events

| Method | Endpoint | Access |
|---|---|---|
| POST | `/events` | Organizer |
| GET | `/events` (`?search=`) | Public |
| GET | `/events/:id` | Public |
| PATCH | `/events/:id` | Owner organizer |
| DELETE | `/events/:id` | Owner organizer |

**Create body:** `{ "title": "...", "description": "...", "category": "tech", "date": "2026-12-30T10:00:00.000Z", "location": "Dhaka Tech Hub", "total_seats": 50, "price": 1500.00 }`. Errors: 400, 401, 403.

**Update:** send at least one of `title, description, category, date, location, total_seats, price`. When `total_seats` changes, `available_seats = new_total - sold`. Errors: 400, 401, 403, 404.

**Delete:** blocked with 400 if the event has confirmed bookings. Errors: 400, 401, 403, 404.

**Search:** case-insensitive match on title or description, newest first.

### Bookings

| Method | Endpoint | Access |
|---|---|---|
| POST | `/bookings` | Any logged-in user |
| GET | `/bookings` | Any logged-in user (own bookings) |
| PATCH | `/bookings/:id/cancel` | Booking owner |

**Book body:** `{ "event_id": 1, "tickets_booked": 2 }`. Rules: 404 event missing, 403 organizer booking own event, 400 event passed or insufficient seats. `total_price = price * tickets_booked`.

**Cancel rules:** 404 not found, 403 not owner, 409 already cancelled, 400 event passed. Seats are returned on success.

##  Database

Tables: `users`, `events`, `bookings`, with `CHECK`, `UNIQUE`, `NOT NULL` and foreign key constraints (bookings cascade-delete with their event). Bookings and cancellations run inside SQL transactions with row locks.

##  Interview Video

<https://drive.google.com/file/d/1plPbSLvMvr2fCUdbQewj5vFfJ1KKGor_/view?usp=sharing>

