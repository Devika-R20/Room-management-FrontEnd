// Shows every simple field of a booking as a small tag.
export function Details({ data, skip = [] }) {
  return (
    <div>
      {Object.entries(data)
        .filter(([k, v]) => !skip.includes(k) && v !== null && typeof v !== "object")
        .map(([k, v]) => (
          <span className="tag" key={k}>{k}: {String(v)}</span>
        ))}
    </div>
  );
}

export default function BookingCard({ booking, onCancel }) {
  return (
    <div className="card">
      <Details data={booking} skip={["id"]} />
      {onCancel && (
        <div className="row">
          <button className="btn danger" onClick={() => onCancel(booking.id)}>Cancel</button>
        </div>
      )}
    </div>
  );
}
