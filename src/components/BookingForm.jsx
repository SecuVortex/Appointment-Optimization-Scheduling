import React, { useState } from "react";
import { SERVICES, TIME_SLOTS, getTodayString } from "../constants/scheduleConfig.js";

export default function BookingForm({
  appointments,
  selectedDate,
  onDateChange,
  onBookAppointment,
  onShowAlert
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0].value);
  const [timeSlot, setTimeSlot] = useState("");

  const today = getTodayString(0);

  const bookedSlots = selectedDate
    ? appointments.filter((app) => app.date === selectedDate).map((app) => app.timeSlot)
    : [];

  const availableCount = TIME_SLOTS.length - bookedSlots.length;

  function handleDateInput(e) {
    setTimeSlot("");
    onDateChange(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      onShowAlert("Please enter all required patient contact details.", "danger");
      return;
    }

    if (!/^\d{10}$/.test(trimmedPhone)) {
      onShowAlert("Please enter a valid 10-digit phone number.", "danger");
      return;
    }

    if (!selectedDate) {
      onShowAlert("Please select an appointment date.", "danger");
      return;
    }

    if (!timeSlot) {
      onShowAlert("Please click and select an available time slot.", "danger");
      return;
    }

    const success = onBookAppointment({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      service,
      date: selectedDate,
      timeSlot
    });

    if (success) {
      setName("");
      setEmail("");
      setPhone("");
      setService(SERVICES[0].value);
      setTimeSlot("");
    }
  }

  return (
    <div className="content-card">
      <div className="card-header-custom">
        <h5 className="mb-0 fw-semibold">
          <i className="bi bi-plus-circle me-2 text-primary"></i>
          Book New Appointment
        </h5>
        <small className="text-muted">Fill details and select an available slot</small>
      </div>

      <div className="card-body-custom">
        <form id="appointment-form" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="userName" className="form-label">
              Full Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              id="userName"
              placeholder="e.g. Rahul Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="row g-2 mb-3">
            <div className="col-sm-6">
              <label htmlFor="userEmail" className="form-label">
                Email Address <span className="text-danger">*</span>
              </label>
              <input
                type="email"
                className="form-control"
                id="userEmail"
                placeholder="rahul@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="col-sm-6">
              <label htmlFor="userPhone" className="form-label">
                Phone Number <span className="text-danger">*</span>
              </label>
              <input
                type="tel"
                className="form-control"
                id="userPhone"
                placeholder="10-digit number"
                pattern="[0-9]{10}"
                title="Please enter a 10-digit phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="serviceType" className="form-label">
              Required Service / Department <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              id="serviceType"
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              {SERVICES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="appointmentDate" className="form-label">
              Appointment Date <span className="text-danger">*</span>
            </label>
            <input
              type="date"
              className="form-control"
              id="appointmentDate"
              min={today}
              value={selectedDate}
              onChange={handleDateInput}
              required
            />
            <div className="form-text">Select a date to check live slot availability.</div>
          </div>

          <div className="mb-4">
            <label className="form-label d-flex justify-content-between align-items-center">
              <span>
                Available Time Slot <span className="text-danger">*</span>
              </span>
              <span
                id="slot-summary-text"
                className={`slot-summary ${
                  !selectedDate
                    ? "text-muted"
                    : availableCount > 0
                    ? "text-success"
                    : "text-danger"
                }`}
              >
                {selectedDate
                  ? `${availableCount} of ${TIME_SLOTS.length} slots available`
                  : "Select date first"}
              </span>
            </label>

            <div className="slot-grid" id="slot-container">
              {selectedDate &&
                TIME_SLOTS.map((slot) => {
                  const isBooked = bookedSlots.includes(slot);
                  const isSelected = timeSlot === slot;
                  const className = `slot-item ${isBooked ? "booked" : ""} ${
                    isSelected ? "selected" : ""
                  }`;

                  return (
                    <button
                      key={slot}
                      type="button"
                      className={className}
                      disabled={isBooked}
                      onClick={() => setTimeSlot(slot)}
                    >
                      <span>{slot}</span>
                      {isBooked && (
                        <span className="badge bg-danger" style={{ fontSize: "0.6rem" }}>
                          Booked
                        </span>
                      )}
                    </button>
                  );
                })}
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold" id="submit-btn">
            <i className="bi bi-check2-circle me-1"></i> Confirm &amp; Book Slot
          </button>
        </form>
      </div>
    </div>
  );
}
