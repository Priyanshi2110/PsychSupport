// src/components/Appointments.jsx
import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [booking, setBooking] = useState(false);
  const [cancelling, setCancelling] = useState(new Set());

  // Load all appointments
  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await API.get('/appointments');
      setAppointments(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  // Book new appointment
  const bookAppointment = async () => {
    if (!time) {
      alert("Please select a date & time.");
      return;
    }
    try {
      setBooking(true);
      await API.post('/appointments', { time });
      setTime('');
      await loadAppointments();
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  // Cancel appointment
  const cancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;

    setCancelling(prev => new Set(prev).add(id));

    try {
      await API.delete(`/appointments/${id}`);
      await loadAppointments();
    } catch (err) {
      alert(err.response?.data?.message || 'Cancellation failed');
    } finally {
      setCancelling(prev => {
        const updated = new Set(prev);
        updated.delete(id);
        return updated;
      });
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Book an Appointment</h3>

      <div className="card p-3 shadow-sm w-50">
        <label className="form-label">Select Date & Time</label>
        <input
          type="datetime-local"
          className="form-control"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          className="btn btn-primary mt-3"
          onClick={bookAppointment}
          disabled={booking}
        >
          {booking ? "Booking..." : "Book Appointment"}
        </button>
      </div>

      <hr className="my-4" />

      <h4>Your Appointments</h4>

      {loading && <div className="mt-3">Loading...</div>}
      {error && <div className="alert alert-danger mt-3">{error}</div>}
      
      {!loading && appointments.length === 0 && (
        <div className="alert alert-info mt-3">No appointments booked yet.</div>
      )}

      {!loading && appointments.length > 0 && (
        <table className="table table-bordered mt-3 w-75">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Counselor</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id}>
                <td>{new Date(appt.time).toLocaleString()}</td>
                <td>{appt.status}</td>
                <td>{appt.counselor || "Not Assigned"}</td>
                <td>
                  {appt.status !== "CANCELLED" ? (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => cancelAppointment(appt.id)}
                      disabled={cancelling.has(appt.id)}
                    >
                      {cancelling.has(appt.id) ? "Cancelling..." : "Cancel"}
                    </button>
                  ) : (
                    <span className="text-muted">Cancelled</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
