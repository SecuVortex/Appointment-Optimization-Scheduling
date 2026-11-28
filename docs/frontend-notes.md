# Frontend Architecture & UI Notes

**Owner:** Krishna Upadhyay (Frontend Development) — Batch 06, Section 3SD  
**Files:** `index.html`, `style.css`, `app.js`  
**Stack:** HTML5, CSS3 (CSS custom properties), Bootstrap 5.3.3, Bootstrap Icons 1.11.3, Google Fonts (`Inter`), and Vanilla JavaScript (ES6+)

This document summarizes the dashboard layout, booking form validation, and interactive time-slot states implemented in the frontend.

---

## 1. Page Layout (`index.html` & `style.css`)

- **Top Navigation Bar (`.navbar.bg-navy`):** Displays the application brand icon, title (*Appointment Optimization & Scheduling*), batch subtitle, and status badges (`System Active`, `LocalStorage Mode`).
- **Metrics / Stats Bar:** Three `.stat-card` summary cards updated dynamically by `updateStats()` in `app.js`:
  - **Total Scheduled (`#stat-total`):** Total stored appointments.
  - **Active Bookings (`#stat-active`):** Current active booking count.
  - **Slots per Day (`#stat-slots-count`):** Shows remaining open slots for the currently selected date (or `6 per day` when no date is selected).
- **Alert Banner (`#alert-container`):** Renders dismissible Bootstrap alerts via `showAlert(message, type)` and auto-dismisses after `4500ms`.
- **Two-Column Workspace (`.row.g-4`):**
  - **Left Column (`.col-lg-5`) — Book New Appointment:** Contains `#appointment-form` inside a `.content-card`.
  - **Right Column (`.col-lg-7`) — Scheduled Appointments:** Contains search (`#search-input`), filter pills (`.btn-filter`: `all`, `upcoming`, `today`), and the dynamic booking list (`#appointments-list`).
- **Academic Footer:** Displays GLA University, Mathura department and batch details.

---

## 2. Booking Form & Validation (`index.html` & `app.js`)

The booking form (`#appointment-form`) collects the following inputs:

| Field | Element ID | Validation / Behavior |
| :--- | :--- | :--- |
| Full Name | `#userName` | Required text input (trimmed on submit) |
| Email Address | `#userEmail` | Required `email` input |
| Phone Number | `#userPhone` | Required 10-digit `tel` input (`pattern="[0-9]{10}"`, validated against `/^\d{10}$/`) |
| Service / Department | `#serviceType` | Required `<select>` with 6 consultation/screening options |
| Appointment Date | `#appointmentDate` | Required `date` input initialized to today with `min` set to today |
| Time Slot | `#selectedTimeSlot` | Hidden required input populated by clicking an available slot button |

On form submission:
1. Validates contact fields, 10-digit phone format, date, and selected time slot.
2. Checks `appointments` for an existing booking matching `(date, timeSlot)` and blocks duplicates with a danger alert if a conflict exists.
3. Generates the next sequential ID (`APT-2026-xxx`), prepends the record, saves to `localStorage` (`gla_appointment_records`), resets the form (preserving the selected date), and re-renders slots and appointments.

---

## 3. Time Slot Grid & States (`style.css` & `app.js`)

Daily slots are defined in `TIME_SLOTS` (`09:00 AM`, `10:00 AM`, `11:00 AM`, `01:00 PM`, `03:00 PM`, `04:00 PM`) and rendered inside `.slot-grid` (3 columns on desktop, 2 columns below `480px`).

`renderSlots()` computes booked slots for the selected date, updates `#slot-summary-text` (`<N> of 6 slots available`), and renders `.slot-item` buttons with distinct visual states:

- **Available (`.slot-item`):** White background (`#ffffff`), slate border (`#cbd5e1`), pointer cursor; hovers highlight in `#eff6ff` with `--color-primary` (`#2563eb`).
- **Selected (`.slot-item.selected`):** Solid `--color-primary` (`#2563eb`) background and border with `#ffffff` text.
- **Booked (`.slot-item.booked`):** Red-tinted (`#fef2f2` background, `#fecaca` border, `#991b1b` text), `opacity: 0.75`, `cursor: not-allowed`, includes a `Booked` badge, and omits the click handler.
- **Disabled (`.slot-item.disabled`):** Utility state styled with `#f1f5f9` background, `opacity: 0.5`, and `cursor: not-allowed`.

---

## 4. Scheduled Appointments List (`app.js`)

- **Search & Filter:** `renderAppointments()` filters records by `#search-input` (matching `name`, `phone`, `email`, or `service`) and active `.btn-filter` tab (`all`, `upcoming`, `today`), then sorts chronologically by `date` and `TIME_SLOTS` order.
- **Card Display & Cancellation:** Each record renders as an `.appointment-entry` card (or `.empty-placeholder` when empty) with an escaped HTML summary and a `.cancel-btn` button. Clicking Cancel prompts `confirm()`, removes the booking, saves to `localStorage`, and immediately frees the slot in the UI.
