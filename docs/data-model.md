# Data Model & Storage Documentation

**Project:** Appointment Optimization & Scheduling System  
**Institution:** GLA University, Mathura  
**Department:** Department of Computer Engineering & Applications  
**Course:** Mini Project – 1 (Batch 06 - 3SD)  
**Assigned Role:** Database Management  
**Team Member:** Kshma (Roll No: 2415000859)  

---

## 1. Overview & Storage Architecture

The current implementation of the Appointment Optimization & Scheduling system operates as a client-side web application. It utilizes the browser's persistent **Web Storage API (`localStorage`)** to manage and retain appointment records without requiring an active external database server.

All records are serialized as a JSON string and stored under a single dedicated storage key in the client's browser.

### Storage Key Definition
- **Key Name:** `"gla_appointment_records"`
- **Storage Type:** Key-Value Store (`window.localStorage`)
- **Data Format:** JSON-serialized Array of Objects (`Array<Appointment>`)
- **Character Encoding:** UTF-16 (standard browser `localStorage` string format)

---

## 2. Appointment Record Schema

Each appointment in the system is represented as an object with exactly nine (9) fields. Below is the comprehensive field-level specification extracted directly from `app.js`:

| Field Name | Data Type | Requirement | Format / Permitted Values | Description & Source |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `String` | Mandatory | `^APT-2026-\d+$` (e.g., `"APT-2026-101"`) | Primary identifier generated incrementally by `generateAppointmentId()`. Starts at 101. |
| `name` | `String` | Mandatory | Non-empty string | Patient's full name from `#userName`. Trimmed of whitespace. |
| `email` | `String` | Mandatory | Valid email string | Patient's email address from `#userEmail`. |
| `phone` | `String` | Mandatory | Exactly 10 digits (`^\d{10}$`) | Patient's contact number from `#userPhone`. Enforced via regex. |
| `service` | `String` | Mandatory | Defined select options | Medical service or department selected from `#serviceType`. |
| `date` | `String` | Mandatory | ISO date: `YYYY-MM-DD` | Date of appointment selected from `#appointmentDate`. Minimum value restricted to current date. |
| `timeSlot` | `String` | Mandatory | One of predefined `TIME_SLOTS` | Scheduled time window from interactive slot selector (`#selectedTimeSlot`). |
| `status` | `String` | Mandatory | `"Confirmed"` | Booking status, assigned statically upon creation. |
| `createdAt` | `String` | Mandatory | ISO 8601 UTC timestamp | System generation timestamp recorded via `new Date().toISOString()`. |

### Permitted Service Values
Defined in `index.html`:
- `General Consultation` (Dr. Anurag Das)
- `Dental Care` (Dr. K. Sharma)
- `Cardiology Checkup` (Dr. P. Verma)
- `Orthopedic Consultation` (Dr. R. Gupta)
- `Pediatrics & Child Care` (Dr. S. Singh)
- `Health Screening` (Routine Health Screening)

### Permitted Time Slots
Defined in `app.js` constant `TIME_SLOTS`:
- `09:00 AM`
- `10:00 AM`
- `11:00 AM`
- `01:00 PM`
- `03:00 PM`
- `04:00 PM`

---

## 3. Sample JSON Data Representation

The following JSON snippet illustrates the exact structure stored within `localStorage.getItem("gla_appointment_records")`:

```json
[
  {
    "id": "APT-2026-104",
    "name": "Rahul Sharma",
    "email": "rahul.sharma@example.com",
    "phone": "9876543210",
    "service": "General Consultation",
    "date": "2026-11-28",
    "timeSlot": "10:00 AM",
    "status": "Confirmed",
    "createdAt": "2026-11-28T06:35:12.450Z"
  },
  {
    "id": "APT-2026-101",
    "name": "Aman Gupta",
    "email": "aman.gupta@example.com",
    "phone": "9876543210",
    "service": "General Consultation",
    "date": "2026-11-28",
    "timeSlot": "09:00 AM",
    "status": "Confirmed",
    "createdAt": "2026-11-28T06:00:00.000Z"
  }
]
```

---

## 4. Lifecycle & CRUD Operations

All data operations are handled synchronously in `app.js` through the in-memory array `appointments` and synchronized to `localStorage`.

```
+-------------------------------------------------------------------------+
|                              CRUD LIFECYCLE                             |
|                                                                         |
|  [Create]   ---> Validates & Checks Slot Conflicts ---> Unshift to Array |
|                                                              |          |
|  [Read]     <--- Parse localStorage & Apply Filters    <-----+          |
|                                                              |          |
|  [Update]   ---> (Not Implemented: Must Cancel & Rebook)     | Sync     |
|                                                              | with     |
|  [Delete]   ---> Confirm & Filter by ID               ---> [Storage]    |
+-------------------------------------------------------------------------+
```

### 1. Create (Insert Record)
- **Trigger:** Form submission event listener on `#appointment-form`.
- **Validation Pipeline:**
  1. Checks for non-empty values across `name`, `email`, and `phone`.
  2. Enforces 10-digit numeric format on `phone` using `/^\d{10}$/`.
  3. Validates selection of `date` and `timeSlot`.
  4. **Collision Prevention Check:** Executes `appointments.some(app => app.date === date && app.timeSlot === timeSlot)`. If a conflict exists, insertion is rejected with an alert.
- **Persistence:**
  1. Generates unique identifier: `generateAppointmentId()`.
  2. Creates new record object with timestamp `createdAt: new Date().toISOString()`.
  3. Adds record to the beginning of the array: `appointments.unshift(newAppointment)`.
  4. Commits changes via `saveAppointments()` executing `localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))`.

### 2. Read / Retrieve (Query Records)
- **Initialization (`loadInitialData`):**
  - Reads `localStorage.getItem("gla_appointment_records")`.
  - Deserializes with `JSON.parse(raw)`.
  - **Cold Start Fallback:** If storage is empty, injects three pre-seeded sample records (`APT-2026-101`, `APT-2026-102`, `APT-2026-103`) and commits them to `localStorage`.
- **Live Queries for UI Rendering:**
  - **Slot Availability (`renderSlots`):** Filters `appointments.filter(a => a.date === selectedDate)` to extract occupied slots and mark buttons as `Booked`.
  - **List Filtering (`renderAppointments`):**
    - Search Query: Filters `name`, `phone`, `email`, and `service` using case-insensitive substring match.
    - Tab Filter: `"all"`, `"today"` (`app.date === today`), or `"upcoming"` (`app.date >= today`).
    - Sorting: Sorts chronologically by `date` (ascending), then by slot sequence index in `TIME_SLOTS`.
  - **Statistics (`updateStats`):** Reads `appointments.length` for total bookings and calculates remaining daily slots.

### 3. Update (Record Modification)
- **Status in Codebase:** **Not Implemented.**
- The existing codebase does not provide an inline edit or reschedule mutation.
- To modify an appointment, the user must cancel the existing booking and submit a new booking with the updated date/time.

### 4. Delete (Cancellation)
- **Trigger:** Click event on `.cancel-btn` carrying `data-id`.
- **Process:**
  1. Locates target appointment by `id` using `appointments.find(a => a.id === id)`.
  2. Prompts browser confirmation dialog: `confirm(...)`.
  3. Upon user confirmation, removes the record: `appointments = appointments.filter(a => a.id !== id)`.
  4. Calls `saveAppointments()` to commit the filtered array to `localStorage`.
  5. Triggers `renderSlots()`, `renderAppointments()`, and `updateStats()` to immediately free the vacated time slot for booking.

---

## 5. Data Constraints & Integrity Rules

1. **Slot Exclusivity (Composite Key Constraint):**
   - The combination of `(date, timeSlot)` functions as a unique constraint.
   - Enforced client-side before commit: no two records can share the same date and time slot.
2. **Deterministic Primary Key Generation:**
   - IDs follow `APT-2026-N`, where `N` is calculated as `max(existing numeric IDs) + 1`.
   - Parsing via `/^APT-2026-(\d+)$/` ensures that cancelled records do not cause duplicate ID collisions on subsequent bookings.
3. **Temporal Validity:**
   - Date input minimum is dynamically clamped to today (`appointmentDateInput.min = today`), preventing historical date bookings.
4. **Data Isolation:**
   - All data is scoped to the client browser origin under `localStorage`. Data does not persist across different browsers or client devices.

---

## 6. Summary for College Presentation / Viva

- **Data Model Paradigm:** Document-oriented flat JSON array in browser client storage.
- **Key Name:** `gla_appointment_records`
- **Fields per Record:** 9 (`id`, `name`, `email`, `phone`, `service`, `date`, `timeSlot`, `status`, `createdAt`).
- **Core Optimization Logic:** Prevents double-booking via client-side conflict detection on `(date, timeSlot)` and dynamically disables booked time slot elements.
- **Future Database Roadmap:** Transition from browser `localStorage` to a centralized backend with **Node.js / Express.js** REST APIs and a **MongoDB / Mongoose** document collection.
