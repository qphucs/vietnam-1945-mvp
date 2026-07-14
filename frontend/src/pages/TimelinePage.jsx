import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import { getEvents } from "../services/eventService";
import { getProgress } from "../services/progressService";

function TimelinePage() {
  const [events, setEvents] = useState([]);
  const [progress, setProgress] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTimelineData() {
      try {
        const [eventData, progressData] = await Promise.all([
          getEvents(),
          getProgress(),
        ]);

        const eventsWithProgress = eventData.map((event) => {
          const isUnlocked = progressData.unlockedEventIds.includes(event.id);

          return {
            ...event,
            status: isUnlocked ? "unlocked" : "locked",
          };
        });

        setEvents(eventsWithProgress);
        setProgress(progressData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTimelineData();
  }, []);

  return (
    <main className="page timeline-page paper-panel">
      <section className="timeline-wrapper">
        <div className="section-header stitch-card">
          <span className="stitch-label">Hành trình lịch sử</span>

          <h1 className="stitch-title">Timeline Cách mạng tháng Tám 1945</h1>

          <p>
            Timeline hiện được kết hợp từ backend Events API và Progress API.
            Các sự kiện sẽ mở khóa theo tiến trình học tập.
          </p>
        </div>

        {progress && (
          <div className="stitch-card">
            <span className="stitch-label">Tiến trình hiện tại</span>
            <h3>{progress.currentStage}</h3>
            <p>
              Tổng điểm: <strong>{progress.totalPoints}</strong>
            </p>
          </div>
        )}

        {loading && (
          <div className="stitch-card">
            <p>Đang tải dữ liệu timeline...</p>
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
