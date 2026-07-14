import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEventById } from "../services/eventService";
import "../styles/map.css";

function MapPage() {
  const { eventId } = useParams();
  const currentEventId = Number(eventId);

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const primaryNpcId = currentEventId === 5 ? 3 : currentEventId === 2 ? 1 : 1;

  useEffect(() => {
    async function fetchEvent() {
      try {
        const data = await getEventById(currentEventId);
        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [currentEventId]);

  if (loading) {
    return (
      <main className="page map-page paper-panel">
        <section className="stitch-card">
          <h1 className="stitch-title">Đang tải bản đồ...</h1>
        </section>
      </main>
    );
  }

  if (error || !event) {
    return (
      <main className="page map-page paper-panel">
        <section className="stitch-card">
          <span className="stitch-label">Lỗi dữ liệu</span>
          <h1 className="stitch-title">Không tìm thấy bản đồ sự kiện</h1>
          <p>{error}</p>

          <div className="actions">
            <Link className="stitch-btn" to="/timeline">
              Quay lại timeline
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page map-page paper-panel">
      <section className="map-layout">
        <aside className="map-info-panel stitch-card">
          <span className="stitch-label">Bản đồ 2D / Historical Quest</span>

          <h1 className="stitch-title">{event.title}</h1>

          <div className="map-meta">
            <span>📅 {event.date}</span>
            <span>📍 {event.location}</span>
          </div>

          <p>{event.shortDescription}</p>

          <div className="map-objective pixel-border">
            <strong>Mục tiêu:</strong>
            <p>
              Khám phá khu vực sự kiện, gặp NPC lịch sử và hoàn thành nhiệm vụ
              học tập để tăng tiến trình.
            </p>
          </div>

          <div className="actions map-actions">
            <Link className="stitch-btn" to={`/chat/${primaryNpcId}`}>
              Gặp NPC
            </Link>

            <Link className="stitch-btn secondary" to={`/quests/${event.id}`}>
              Mở nhiệm vụ
            </Link>

            <Link className="stitch-btn secondary" to={`/events/${event.id}`}>
              Quay lại hồ sơ
            </Link>
          </div>
        </aside>

        <section className="game-map-frame pixel-border">
          <div className="map-topbar">
            <span>Vietnam 1945</span>
            <span>{event.location}</span>
          </div>

          <div className="pixel-map">
            <div className="map-tile tile-road road-1" />
            <div className="map-tile tile-road road-2" />
            <div className="map-tile tile-road road-3" />
            <div className="map-tile tile-building building-1">Ủy ban</div>
            <div className="map-tile tile-building building-2">
              Quảng trường
            </div>
            <div className="map-tile tile-building building-3">Nhà dân</div>
            <div className="map-tile tile-flag">🇻🇳</div>
            <div className="map-tile tile-crowd crowd-1">👥</div>
            <div className="map-tile tile-crowd crowd-2">👥</div>
            <div className="map-tile tile-crowd crowd-3">👥</div>
            <div className="map-tile tile-npc">🎖️</div>
            <div className="map-tile tile-player">🧑‍🎓</div>

            <div className="map-location-label label-event">Sự kiện chính</div>

            <div className="map-location-label label-npc">NPC lịch sử</div>

            <div className="map-location-label label-player">Người học</div>
          </div>

          <div className="map-bottombar">
            <span>WASD / Click demo</span>
            <span>Quest area unlocked</span>
          </div>
        </section>
      </section>
    </main>
  );
}

export default MapPage;
