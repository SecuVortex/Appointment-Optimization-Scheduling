# Backend & REST API Design

**Owner:** Maan Pratap Singh (Backend & API) — Batch 06, Section 3SD  
**Planned Stack:** Node.js, Express.js, MongoDB & Mongoose (per project synopsis)

This document defines the planned REST API layer to replace browser-only `localStorage` persistence (`app.js`) with persistent MongoDB storage and server-side slot conflict enforcement.

---

## Base URL

`/api` (served alongside the static frontend by the Express/Node.js server)

---

## Endpoints Overview

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/appointments` | List appointments (with optional filters) | `200 OK` |
| `POST` | `/api/appointments` | Validate, check slot conflict, and create booking | `201 Created` |
| `DELETE` | `/api/appointments/:id` | Cancel an appointment and free its time slot | `200 OK` |

---

## 1. `GET /api/appointments`

Retrieves scheduled appointments sorted chronologically by `date` and `timeSlot`.

### Optional Query Parameters
- `date` (`YYYY-MM-DD`): Filter bookings for a specific date (used to compute available vs. booked slots).
- `filter` (`all` | `today` | `upcoming`): Match the dashboard tab filters.
- `search` (`string`): Case-insensitive match against `name`, `email`, `phone`, or `service`.

### Sample Response (`200 OK`)
```json
{
  "appointments": [
    {
      "id": "APT-2026-101",
      "name": "Aman Gupta",
      "email": "aman.gupta@example.com",
      "phone": "9876543210",
      "service": "General Consultation",
      "date": "2026-11-28",
      "timeSlot": "09:00 AM",
      "status": "Confirmed",
      "createdAt": "2026-11-28T06:30:00.000Z"
    }
  ]
}
```

---

## 2. `POST /api/appointments`

Creates a new appointment after validating required fields and checking slot availability.

### Request Body
```json
{
  "name": "Aman Gupta",
  "email": "aman.gupta@example.com",
  "phone": "9876543210",
  "service": "General Consultation",
  "date": "2026-11-28",
  "timeSlot": "10:00 AM"
}
```

### Validation & Conflict Rules
- Required fields: `name`, `email`, `phone` (10-digit numeric string), `service`, `date` (`YYYY-MM-DD`, today or future), and `timeSlot` (one of `09:00 AM`, `10:00 AM`, `11:00 AM`, `01:00 PM`, `03:00 PM`, `04:00 PM`).
- **Duplicate-slot check:** Reject with `409 Conflict` if an appointment already exists for the same `(date, timeSlot)`.

### Responses
- `201 Created`: Returns the created appointment object (with generated `id`, `status: "Confirmed"`, and `createdAt`).
- `400 Bad Request`: Missing or invalid input fields.
- `409 Conflict`: Selected time slot is already booked for that date.

---

## 3. `DELETE /api/appointments/:id`

Cancels an existing appointment by its appointment ID (e.g., `APT-2026-101`), immediately making the `(date, timeSlot)` pair available again.

### Path Parameter
- `id`: Appointment identifier (`APT-2026-xxx`).

### Responses
- `200 OK`: `{ "message": "Appointment cancelled", "id": "APT-2026-101" }`
- `404 Not Found`: No appointment exists with the given `id`.

---

## MongoDB / Mongoose Notes

- Enforce duplicate prevention at the database level with a unique compound index on `{ date: 1, timeSlot: 1 }` in the `Appointment` Mongoose schema so concurrent requests cannot double-book the same slot.
