import React, { useState } from "react";
import { TIME_SLOTS, getTodayString } from "../constants/scheduleConfig.js";

const FILTERS = [
  { id: "all", label: "All Bookings" },
  { id: "upcoming", label: "Upcoming" },
  { id: "today", label: "Today" }
];

export default function AppointmentList({ appointments, onCancelAppointment }) {
  const [currentFilter, setCurrentFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const today = getTodayString(0);

  const filteredAppointments = appointments
    .filter((app) => {
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const matches =
          app.name.toLowerCase().includes(q) ||
          app.phone.includes(q) ||
          app.email.toLowerCase().includes(q) ||
          app.service.toLowerCase().includes(q);
        if (!matches) return false;
      }

      if (currentFilter === "today") return app.date === today;
      if (currentFilter === "upcoming") return app.date >= today;
      return true;
    })
    .sort((a, b) => {
      const dateCmp = a.date.localeCompare(b.date);
      if (dateCmp !== 0) return dateCmp;
      return TIME_SLOTS.indexOf(a.timeSlot) - TIME_SLOTS.indexOf(b.timeSlot);
    });

  return (
    <div className="content-card">
      <div className="card-header-custom d-flex flex-wrap justify-content-between align-items-center gap-2">
        <div>
          <h5 className="mb-0 fw-semibold">
            <i className="bi bi-list-check me-2 text-primary"></i>
            Scheduled Appointments
          </h5>
          <small className="text-muted">Manage active bookings and track appointments</small>
        </div>

        <div className="d-flex align-items-center gap-2">
          <input
            type="text"
            id="search-input"
            className="form-control form-control-sm"
            placeholder="Search patient..."
            style={{ maxWidth: "180px" }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="card-body-custom">
        <div className="d-flex gap-2 mb-3 pb-2 border-bottom">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              data-filter={filter.id}
              className={`btn btn-sm btn-filter ${currentFilter === filter.id ? "active" : ""}`}
              onClick={() => setCurrentFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div id="appointments-list">
          {filteredAppointments.length === 0 ? (
            <div className="empty-placeholder">
              <i className="bi bi-calendar-x"></i>
              <p className="mb-1 fw-semibold text-dark">No appointments found</p>
              <small>No appointments match the selected filter or search.</small>
            </div>
          ) : (
            filteredAppointments.map((app) => (
              <div key={app.id} className="appointment-entry">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <span className="apt-token">{app.id}</span>
                      <span className="service-pill">{app.service}</span>
                      <span
                        className="badge bg-success-subtle text-success border border-success-subtle"
                        style={{ fontSize: "0.65rem" }}
                      >
                        Confirmed
                      </span>
                    </div>

                    <div className="apt-name">{app.name}</div>

                    <div className="apt-meta mt-1">
                      <span className="me-3">
                        <i className="bi bi-telephone me-1"></i>
                        {app.phone}
                      </span>
                      <span>
                        <i className="bi bi-envelope me-1"></i>
                        {app.email}
                      </span>
                    </div>

                    <div className="mt-2 fw-semibold" style={{ fontSize: "0.88rem" }}>
                      <span className="text-primary me-3">
                        <i className="bi bi-calendar-date me-1"></i>
                        {app.date}
                      </span>
                      <span className="text-dark">
                        <i className="bi bi-clock me-1"></i>
                        {app.timeSlot}
                      </span>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm cancel-btn"
                      title="Cancel booking"
                      onClick={() => onCancelAppointment(app.id)}
                    >
                      <i className="bi bi-trash3 me-1"></i>Cancel
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
