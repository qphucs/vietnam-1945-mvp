import { Link } from "react-router-dom";

function EventCard({ event, index }) {
  const isLocked = event.status === "locked";

  return (
    <article className={`event-card stitch-card ${isLocked ? "locked" : ""}`}>
      <div className="event-index pixel-border">
        {isLocked ? "🔒" : String(index + 1).padStart(2, "0")}
      </div>

      <div className="event-card-content">
        <span className="stitch-label">
          {event.date} · {isLocked ? "locked" : "unlocked"}
        </span>

        <h2>{event.title}</h2>

        <p>{event.shortDescription}</p>

        <div className="event-card-footer">
          <span>📍 {event.location}</span>

          {isLocked ? (
            <button className="stitch-btn secondary" type="button" disabled>
              Chưa mở khóa
            </button>
          ) : (
            <Link className="stitch-btn" to={`/events/${event.id}`}>
              Xem sự kiện
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default EventCard;
