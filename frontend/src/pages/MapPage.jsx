import { Link, useParams } from "react-router-dom";
import { historicalEvents, npcs, quests } from "../data/mockData";

function MapPage() {
  const { eventId } = useParams();
  const currentEventId = Number(eventId);

  const event = historicalEvents.find((item) => item.id === currentEventId);
  const relatedNpcs = npcs.filter((npc) => npc.eventId === currentEventId);
  const relatedQuests = quests.filter(
    (quest) => quest.eventId === currentEventId,
  );

  if (!event) {
    return (
      <main className="page paper-panel">
        <section className="stitch-card">
          <span className="stitch-label">Lỗi bản đồ</span>
          <h1 className="stitch-title">Không tìm thấy bản đồ</h1>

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
        <div className="map-main stitch-card">
          <div className="map-header">
            <div>
              <span className="stitch-label">Bản đồ 2D</span>
              <h1 className="stitch-title">{event.title}</h1>
              <p>📍 {event.location}</p>
            </div>

            <Link className="stitch-btn secondary" to={`/events/${event.id}`}>
              Hồ sơ sự kiện
            </Link>
          </div>

          <div className="game-map map-grid pixel-border">
            <div className="map-zone zone-center">Khu vực sự kiện</div>
            <div className="map-zone zone-left">Tư liệu</div>
            <div className="map-zone zone-right">Nhiệm vụ</div>

            <div className="player-token">🧍 Bạn</div>

            {relatedNpcs.map((npc, index) => (
              <Link
                key={npc.id}
                to={`/chat/${npc.id}`}
                className={`npc-token npc-token-${index + 1}`}
              >
                <span>{npc.avatar}</span>
                <strong>{npc.name}</strong>
              </Link>
            ))}

            {relatedQuests.map((quest, index) => (
              <div
                key={quest.id}
                className={`quest-token quest-token-${index + 1}`}
              >
                📜 {quest.title}
              </div>
            ))}
          </div>

          <div className="actions">
            {relatedNpcs.length > 0 && (
              <Link className="stitch-btn" to={`/chat/${relatedNpcs[0].id}`}>
                Trò chuyện NPC
              </Link>
            )}

            <Link className="stitch-btn secondary" to={`/quests/${event.id}`}>
              Mở bảng nhiệm vụ
            </Link>

            <Link className="stitch-btn secondary" to="/timeline">
              Timeline
            </Link>
          </div>
        </div>

        <aside className="map-side">
          <div className="stitch-card">
            <span className="stitch-label">Mục tiêu</span>
            <h3>Hoàn thành sự kiện</h3>
            <p>
              Gặp NPC, đọc thông tin và hoàn thành nhiệm vụ để cập nhật tiến
              trình học tập.
            </p>
          </div>

          <div className="stitch-card">
            <span className="stitch-label">NPC trong khu vực</span>

            {relatedNpcs.length > 0 ? (
              relatedNpcs.map((npc) => (
                <Link
                  key={npc.id}
                  className="npc-mini-card"
                  to={`/chat/${npc.id}`}
                >
                  <span className="npc-avatar">{npc.avatar}</span>
                  <div>
                    <strong>{npc.name}</strong>
                    <p>{npc.role}</p>
                  </div>
                </Link>
              ))
            ) : (
              <p>Chưa có NPC trong khu vực này.</p>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}

export default MapPage;
