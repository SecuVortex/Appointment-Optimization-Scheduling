import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import StatsBar from "./components/StatsBar.jsx";
import BookingForm from "./components/BookingForm.jsx";
import AppointmentList from "./components/AppointmentList.jsx";
import {
  STORAGE_KEY,
  getTodayString,
  generateAppointmentId,
  loadInitialAppointments
} from "./constants/scheduleConfig.js";

export default function App() {
  const [appointments, setAppointments] = useState(() => loadInitialAppointments());
  const [selectedDate, setSelectedDate] = useState(() => getTodayString(0));
  const [alert, setAlert] = useState(null);

  // Sync appointments to browser localStorage whenever appointments state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch (err) {
      console.error("Failed to save appointments to localStorage:", err);
    }
  }, [appointments]);

  // Auto-dismiss alert banner after 4.5 seconds
  useEffect(() => {
    if (!alert) return undefined;
    const timer = setTimeout(() => setAlert(null), 4500);
    return () => clearTimeout(timer);
  }, [alert]);

  function showAlert(message, type = "success") {
    setAlert({ message, type });
  }

  function handleBookAppointment(details) {
    const conflict = appointments.some(
      (app) => app.date === details.date && app.timeSlot === details.timeSlot
    );

    if (conflict) {
      showAlert(
        `Conflict Detected: Slot ${details.timeSlot} on ${details.date} is already booked. Please pick another slot.`,
        "danger"
      );
      return false;
    }

    const newId = generateAppointmentId(appointments);
    const newAppointment = {
      id: newId,
      ...details,
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    showAlert(
      `Appointment ${newId} confirmed for ${details.name} on ${details.date} at ${details.timeSlot}!`,
      "success"
    );
    return true;
  }

  function handleCancelAppointment(id) {
    const target = appointments.find((app) => app.id === id);
    if (!target) return;

    const confirmed = window.confirm(
      `Cancel appointment ${target.id} for ${target.name} on ${target.date} at ${target.timeSlot}?`
    );

    if (confirmed) {
      setAppointments((prev) => prev.filter((app) => app.id !== id));
      showAlert(`Appointment ${id} has been cancelled. The time slot is now open.`, "success");
    }
  }

  const bookedCountForDate = selectedDate
    ? appointments.filter((app) => app.date === selectedDate).length
    : 0;

  return (
    <div id="top">
      <Navbar />

      <main className="container my-4">
        <StatsBar
          totalAppointments={appointments.length}
          bookedCountForDate={bookedCountForDate}
          selectedDate={selectedDate}
        />

        {alert && (
          <div id="alert-container">
            <div className={`alert alert-${alert.type} alert-dismissible fade show shadow-sm`} role="alert">
              <i
                className={`bi ${
                  alert.type === "success"
                    ? "bi-check-circle-fill text-success"
                    : "bi-exclamation-triangle-fill text-danger"
                } me-2`}
              ></i>
              <span>{alert.message}</span>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setAlert(null)}
              ></button>
            </div>
          </div>
        )}

        <div className="row g-4">
          <div className="col-lg-5">
            <BookingForm
              appointments={appointments}
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              onBookAppointment={handleBookAppointment}
              onShowAlert={showAlert}
            />
          </div>

          <div className="col-lg-7">
            <AppointmentList
              appointments={appointments}
              onCancelAppointment={handleCancelAppointment}
            />
          </div>
        </div>

        <footer className="mt-5 pt-3 border-top text-center text-muted small">
          <p className="mb-1">
            <strong>GLA University, Mathura</strong> &mdash; Department of Computer Engineering &amp; Applications
          </p>
          <p className="mb-0">
            Mini Project &ndash; 1 (Semester V) | Batch 06 (3SD) | Faculty Mentor: Gagan Vishwakarma
          </p>
        </footer>
      </main>
    </div>
  );
}
