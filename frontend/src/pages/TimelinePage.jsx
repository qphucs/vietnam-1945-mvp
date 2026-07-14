import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import { getEvents } from "../services/eventService";

function TimelinePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  return (
    <main className="page timeline-page paper-panel">
      <section className="timeline-wrapper">
        <div className="section-header stitch-card">
          <span className="stitch-label">Hành trình lịch sử</span>

          <h1 className="stitch-title">Timeline Cách mạng tháng Tám 1945</h1>

          <p>
            Dữ liệu timeline hiện được lấy từ backend Spring Boot thông qua API
            <strong> /api/events</strong>.
          </p>
        </div>

        {loading && (
          <div className="stitch-card">
            <p>Đang tải dữ liệu sự kiện...</p>
          </div>
        )}

        {error && (
          <div className="stitch-card">
            <h3>Lỗi tải dữ liệu</h3>
            <p>{error}</p>
            <p>Hãy kiểm tra backend có đang chạy ở port 8080 không.</p>
          </div>
        )}

        {!loading && !error && (
          <div className="timeline-list">
            {events.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default TimelinePage;
