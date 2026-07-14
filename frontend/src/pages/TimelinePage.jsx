import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import { getEvents } from "../services/eventService";
import { getProgress } from "../services/progressService";
import "../styles/timeline.css";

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

  const unlockedCount = events.filter(
    (event) => event.status === "unlocked",
  ).length;

  return (
    <main className="page timeline-page paper-panel">
      <section className="timeline-hero-upgrade">
        <div className="timeline-hero-content stitch-card">
          <span className="stitch-label">Historical Journey</span>

          <h1 className="timeline-main-title">
            Hành trình
            <br />
            Cách mạng tháng Tám 1945
          </h1>

          <p>
            Đi qua từng mốc lịch sử, mở khóa sự kiện bằng nhiệm vụ học tập và
            tiến gần hơn đến ngày 2/9/1945.
          </p>
        </div>

        <aside className="timeline-progress-panel stitch-card">
          <span className="stitch-label">Tiến trình</span>

          {progress ? (
            <>
              <h2>{progress.totalPoints} điểm</h2>
              <p>{progress.currentStage}</p>

              <div className="timeline-mini-progress pixel-border">
                <div
                  className="timeline-mini-progress-fill"
                  style={{
                    width: `${Math.min(progress.totalPoints, 100)}%`,
                  }}
                />
              </div>

              <p>
                Đã mở khóa:{" "}
                <strong>
                  {unlockedCount}/{events.length}
                </strong>{" "}
                sự kiện
              </p>
            </>
          ) : (
            <p>Đang tải tiến trình...</p>
          )}
        </aside>
      </section>

      <section className="timeline-path-wrapper">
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
          <div className="timeline-path">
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
