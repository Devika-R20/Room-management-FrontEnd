const pad = (n) => String(n).padStart(2, "0");

export function formatDate(value) {
  if (!value) return "";
  const [y, m, d] = String(value).split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });
}

export function formatTime(value) {
  if (!value) return "";
  const [h, m] = String(value).split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${pad(h % 12 === 0 ? 12 : h % 12)}:${pad(m)} ${suffix}`;
}

export default function BookingCard({ booking, onCancel, showUser = false }) {
  const cancelled = booking.status === "CANCELLED";
  return (
    <div className={`card booking ${cancelled ? "is-cancelled" : ""}`}>
      <div className="booking-head">
        <div>
          <h3>{booking.roomName}</h3>
          <p className="muted">{booking.roomNumber}</p>
        </div>
        <span className={`badge ${cancelled ? "badge-red" : "badge-green"}`}>
          {cancelled ? "Cancelled" : "Confirmed"}
        </span>
      </div>

      <div className="info">
        <div><span className="ico">📅</span>{formatDate(booking.bookingDate)}</div>
        <div><span className="ico">🕒</span>{formatTime(booking.startTime)} – {formatTime(booking.endTime)}</div>
        {showUser && <div><span className="ico">👤</span>{booking.userEmail}</div>}
      </div>

      {onCancel && !cancelled && (
        <div className="row">
          <button className="btn danger" onClick={() => onCancel(booking.id)}>Cancel booking</button>
        </div>
      )}
    </div>
  );
}
