import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-navy">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2" href="#top">
          <div className="brand-icon">
            <i className="bi bi-calendar2-check-fill"></i>
          </div>
          <div>
            <span className="brand-title">Appointment Optimization &amp; Scheduling</span>
            <span className="brand-sub">GLA University &bull; Mini Project 1 (Batch 06)</span>
          </div>
        </a>
        <div className="d-none d-md-flex align-items-center gap-2">
          <span className="badge bg-success-subtle text-success border border-success-subtle">
            <i className="bi bi-circle-fill me-1" style={{ fontSize: "0.5rem" }}></i>
            React App Active
          </span>
          <span className="badge bg-secondary-subtle text-secondary border border-secondary-subtle">
            LocalStorage Mode
          </span>
        </div>
      </div>
    </nav>
  );
}
