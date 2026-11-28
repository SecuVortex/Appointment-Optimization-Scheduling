# Manual QA & Testing Checklist

**Owner:** Mayank Dhakre (Research & Presentation) — Batch 06, Section 3SD  
**Scope:** End-to-end manual verification of the frontend scheduling flow (`index.html`, `app.js`, `style.css`) running in `localStorage` mode (`gla_appointment_records`).

---

## Pre-Test Setup

- Open `index.html` directly in a browser or run `npm start` (`http://localhost:3000`).
- On a clean browser profile (empty `localStorage`), confirm 3 sample appointments (`APT-2026-101`, `APT-2026-102`, `APT-2026-103`) load automatically and the stats cards display `3` Total Scheduled and `3` Active Bookings.

---

## 1. Appointment Booking & Validation

| # | Check | Expected Result |
| :--- | :--- | :--- |
| 1.1 | Submit the form with an empty required field (`Full Name`, `Email`, or `Phone`). | Browser validation / danger alert prompts for required patient contact details; no record created. |
| 1.2 | Enter a non-10-digit phone number (e.g., `12345` or `abcdefghij`) and submit. | Validation rejects input; `#userPhone` requires a 10-digit numeric value (`/^\d{10}$/`). |
| 1.3 | Open the `Appointment Date` picker (`#appointmentDate`). | Dates earlier than today are disabled (`min` set to today); selecting a date updates `#slot-summary-text` and `#stat-slots-count`. |
| 1.4 | Submit without clicking a time slot tile. | Alert displays `"Please click and select an available time slot."` and no booking is saved. |
| 1.5 | Fill valid details, select a date and an available slot (`09:00 AM`–`04:00 PM`), and click **Confirm & Book Slot**. | Success alert shows the generated ID (`APT-2026-xxx`); the booking appears in **Scheduled Appointments**; stats increment; `localStorage` persists the record across page reload. |

---

## 2. Duplicate-Slot Blocking

| # | Check | Expected Result |
| :--- | :--- | :--- |
| 2.1 | Select today's date (which has `09:00 AM` and `11:00 AM` pre-seeded). | Booked slots display the `.booked` style with a red `Booked` badge and cannot be selected by clicking. |
| 2.2 | Book an open slot (e.g., `10:00 AM` for today), then re-check the slot grid for the same date. | The newly booked slot immediately switches to `Booked`, and available slot count decreases by 1. |
| 2.3 | Attempt to book an already-occupied `(date, timeSlot)` pair (e.g., via stale state or console test). | `app.js` collision check blocks submission with `"Conflict Detected: Slot <time> on <date> is already booked. Please pick another slot."` |
| 2.4 | Select the same time slot on a **different** date. | Slot is available and books normally (collisions are scoped per `(date, timeSlot)`). |

---

## 3. Search & Filter

| # | Check | Expected Result |
| :--- | :--- | :--- |
| 3.1 | Click **All Bookings**, **Upcoming**, and **Today** filter pills. | List updates to show all records, `date >= today`, or `date === today` respectively, sorted by date and slot order. |
| 3.2 | Type a patient name, email, phone digits, or service name into **Search patient...** (`#search-input`). | List filters live (case-insensitive for name/email/service, substring match for phone). |
| 3.3 | Combine a search query with **Today** or **Upcoming**. | Both the text query and active tab filter apply together. |
| 3.4 | Enter a query that matches no records (e.g., `zzzzz`). | Empty state displays `"No appointments found"`. |

---

## 4. Cancellation & Slot Recovery

| # | Check | Expected Result |
| :--- | :--- | :--- |
| 4.1 | Click **Cancel** on an appointment and choose **Cancel** in the confirmation dialog. | Dialog closes; appointment remains in the list and `localStorage`. |
| 4.2 | Click **Cancel** and choose **OK** in the confirmation dialog. | Appointment is removed; stats decrement; success alert confirms cancellation. |
| 4.3 | Check the time slot grid for the cancelled appointment's date. | The previously booked slot is immediately selectable again (no `Booked` badge). |
| 4.4 | Refresh the page and book a new appointment after a cancellation. | Cancellation persists across reload, and the new booking receives a unique incrementing `APT-2026-xxx` ID without duplicating any existing ID. |
