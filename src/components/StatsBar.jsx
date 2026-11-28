import React from "react";
import { TIME_SLOTS } from "../constants/scheduleConfig.js";

export default function StatsBar({ totalAppointments, bookedCountForDate, selectedDate }) {
  const freeSlots = TIME_SLOTS.length - bookedCountForDate;
  const slotText = selectedDate
    ? `${freeSlots} Left on ${selectedDate.slice(5)}`
    : `${TIME_SLOTS.length} per day`;

  return (
    <div className="row g-3 mb-4">
      <div className="col-md-4">
        <div className="stat-card">
          <div className="stat-icon bg-blue-subtle text-primary">
            <i className="bi bi-calendar-event"></i>
          </div>
          <div>
            <div className="stat-label">Total Scheduled</div>
            <div className="stat-value" id="stat-total">{totalAppointments}</div>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="stat-card">
          <div className="stat-icon bg-green-subtle text-success">
            <i className="bi bi-check-circle"></i>
          </div>
          <div>
            <div className="stat-label">Active Bookings</div>
            <div className="stat-value text-success" id="stat-active">{totalAppointments}</div>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="stat-card">
          <div className="stat-icon bg-amber-subtle text-warning">
            <i className="bi bi-clock-history"></i>
          </div>
          <div>
            <div className="stat-label">Slots per Day</div>
            <div className="stat-value text-dark" id="stat-slots-count">{slotText}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
