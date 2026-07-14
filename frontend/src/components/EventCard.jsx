import { Link } from "react-router-dom";

function EventCard({ event, index }) {
  const isLocked = event.status === "locked";

  return (
    <article className={`event-card stitch-card ${isLocked ? "locked" : ""}`}>
      <div className="event-date pixel-shadow">
        <span>Mốc {index + 1}</span>
        <strong>{event.date}</strong>
      </div>

      <div className="event-content">
        <div className="event-top">
          <h3>{event.title}</h3>

          <span
            className={`event-status ${
              isLocked ? "status-locked" : "status-open"
            }`}
          >
            {isLocked ? "Chưa mở khóa" : "Đã mở khóa"}
          </span>
        </div>

        <p>{event.shortDescription}</p>

        <div className="event-meta">
          <span>📍 {event.location}</span>
        </div>

        <div className="event-actions">
          {isLocked ? (
            <button className="stitch-btn secondary" disabled>
              Chưa mở khóa
            </button>
          ) : (
            <Link className="stitch-btn" to={`/events/${event.id}`}>
              Khám phá sự kiện
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default EventCard;
