import { Link } from "react-router-dom";

function EventCard({ event, index }) {
  const isLocked = event.status === "locked";

  return (
    <article className={`event-card-upgrade ${isLocked ? "locked" : ""}`}>
      <div className="event-path-marker">
        <div className="event-index-badge pixel-border">
          {isLocked ? "🔒" : String(index + 1).padStart(2, "0")}
        </div>

        <div className="event-path-line" />
      </div>

      <div className="event-card-body stitch-card">
        <div className="event-card-top">
          <span className="stitch-label">
            {event.date} · {isLocked ? "Locked" : "Unlocked"}
          </span>

          <span className={`event-state-badge ${isLocked ? "locked" : "open"}`}>
            {isLocked ? "Chưa mở khóa" : "Có thể khám phá"}
          </span>
        </div>

        <h2>{event.title}</h2>

        <p>{event.shortDescription}</p>

        <div className="event-card-footer-upgrade">
          <span>📍 {event.location}</span>

          {isLocked ? (
            <button className="stitch-btn secondary" type="button" disabled>
              Cần làm nhiệm vụ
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
