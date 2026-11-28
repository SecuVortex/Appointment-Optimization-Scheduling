# Appointment Optimization & Scheduling

A React.js web application for booking, tracking, and managing appointments. It checks time-slot availability for any selected date to prevent duplicate bookings and stores records locally in the browser.

This project was submitted as part of **Mini Project – 1 (Semester V)** at **GLA University, Mathura**.

---

## Academic Details

- **Institution:** GLA University, Mathura
- **Department:** Department of Computer Engineering & Applications
- **Course:** Mini Project – 1 (Semester V)
- **Batch:** Batch 06
- **Section:** 3SD
- **Faculty Mentor:** Gagan Vishwakarma
- **Submission Date:** 18 September 2026

### Team Members

| S.No. | Name | Roll No. | Role in Project |
| :---: | :--- | :---: | :--- |
| 1 | Krishna Upadhyay | 2415000849 | Frontend Development |
| 2 | Kshma | 2415000859 | Database Management |
| 3 | Lakshya Agrawal | 2415000887 | Testing & Documentation |
| 4 | Maan Pratap Singh | 2415000906 | Backend & API |
| 5 | Mayank Dhakre | 2415000955 | Research & Presentation |

---

## Problem Statement

Traditional appointment scheduling often relies on manual logs or registers, which causes several common issues:
- Double booking the same doctor or service at the same time.
- No easy way for clients to see which time slots are actually available.
- Cluttered, manual record-keeping that takes too much time to manage.
- Difficulty in cancelling or updating appointments quickly.

This project provides a simple React interface where users can select open slots, book their appointment, and see their scheduled bookings instantly.

---

## Features

- **Appointment Booking:** Users enter their name, email, 10-digit phone number, required service, date, and preferred time slot.
- **Slot Availability Check:** Available slots update live based on the selected date. Once a slot is taken, it is marked as booked and disabled.
- **Duplicate Prevention:** Validation checks stop users from double-booking an existing `(date, timeSlot)` pair.
- **View & Cancel Appointments:** Scheduled appointments appear chronologically with search and filter tabs (`All Bookings`, `Upcoming`, `Today`), and can be cancelled in one click.
- **Local Persistence:** State is synced to browser `localStorage` using `useEffect`, so bookings stay saved across page reloads.

---

## Frontend Overview (Glimpse)

The frontend is built with **React 18** (`useState`, `useEffect`), **Vite**, and **Bootstrap 5**, organized into modular components:

- **`BookingForm`:** Controlled form for Name, Email, Phone, Service dropdown, Date picker (today or future), and interactive time-slot buttons (`09:00 AM`, `10:00 AM`, `11:00 AM`, `01:00 PM`, `03:00 PM`, `04:00 PM`). Booked slots show a red `Booked` badge and are disabled.
- **`AppointmentList`:** Displays confirmed booking cards with patient details, search bar, filter tabs, and a **Cancel** button that immediately frees up the slot.
- **`StatsBar` & `Navbar`:** Live counters for total scheduled appointments, active bookings, and remaining slots for the selected date.

---

## How It Works

```
User fills BookingForm -> Selects date & slot -> App checks slot availability
                                                         |
                     +-----------------------------------+
                     |                                   |
              Slot is free                       Slot is already booked
                     |                                   |
     Update React state (useState)             Show conflict alert
                     |
     Sync to localStorage (useEffect) -> Re-render UI components
```

---

## Tech Stack

- **Frontend:** React.js 18 (`useState`, `useEffect`), HTML5, CSS3, JavaScript (ES6+), Bootstrap 5
- **Build Tool:** Vite (`@vitejs/plugin-react`)
- **Storage:** Browser `localStorage` (frontend-only mode)
- **Full-Stack Architecture (Planned / Future Scope):** Node.js, Express.js REST APIs, MongoDB with Mongoose
- **Tools:** VS Code, Git & GitHub

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/SecuVortex/Appointment-Optimization-Scheduling.git
   cd Appointment-Optimization-Scheduling
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
4. Open your browser at `http://localhost:3000`.

---

## Project Files

- `index.html` — Root HTML template mounting React (`#root`).
- `vite.config.js` — Vite configuration (`port: 3000`).
- `package.json` — React, Vite dependencies, and start/build scripts.
- `src/main.jsx` — React 18 entry point (`ReactDOM.createRoot`).
- `src/App.jsx` — Root component managing `appointments` state, `localStorage` sync, and alert banners.
- `src/index.css` — Custom styling for cards, stats, and slot state badges.
- `src/constants/scheduleConfig.js` — Time slots, services, ID generator, and seed loader.
- `src/components/Navbar.jsx` — Top navigation bar.
- `src/components/StatsBar.jsx` — Live appointment and slot metrics bar.
- `src/components/BookingForm.jsx` — Controlled booking form and interactive slot picker.
- `src/components/AppointmentList.jsx` — Searchable, filterable appointment list with cancellation.
- `Batch 6 Project_Synopsis (1).pdf` — Original project synopsis submitted to the department.
- `Presentation  Batch 06.pptx` — Project presentation slides.

---

## Future Enhancements

As outlined in our project synopsis, the following features are planned for future versions:
- User login and authentication system.
- Admin dashboard to manage all bookings and schedules.
- Appointment rescheduling without cancelling first.
- Automated email and SMS reminders.
- Online payment integration.
- Backend REST API using Node.js/Express and MongoDB database.

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
