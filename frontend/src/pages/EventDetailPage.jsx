import { Link, useParams } from "react-router-dom";
import { historicalEvents, npcs, quests } from "../data/mockData";

function EventDetailPage() {
  const { id } = useParams();
  const eventId = Number(id);

  const event = historicalEvents.find((item) => item.id === eventId);
  const relatedNpcs = npcs.filter((npc) => npc.eventId === eventId);
  const relatedQuests = quests.filter((quest) => quest.eventId === eventId);

  if (!event) {
    return (
      <main className="page paper-panel">
        <section className="stitch-card">
          <span className="stitch-label">Lỗi dữ liệu</span>
          <h1 className="stitch-title">Không tìm thấy sự kiện</h1>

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
    <main className="page event-detail-page paper-panel">
      <section className="event-detail-grid">
        <div className="event-document stitch-card">
          <span className="stitch-label">Hồ sơ sự kiện</span>

          <h1 className="stitch-title">{event.title}</h1>

          <div className="event-info-row">
            <span>📅 {event.date}</span>
            <span>📍 {event.location}</span>
          </div>

          <div className="document-text event-description">
            <p>{event.fullDescription}</p>
          </div>

          <div className="event-warning pixel-border">
            <strong>Nhiệm vụ học tập:</strong>
            <p>
              Đọc bối cảnh, gặp NPC liên quan và hoàn thành nhiệm vụ để mở khóa
              tiến trình tiếp theo.
            </p>
          </div>

          <div className="actions">
            <Link className="stitch-btn" to={`/map/${event.id}`}>
              Bắt đầu khám phá
            </Link>

            <Link className="stitch-btn secondary" to="/timeline">
              Quay lại timeline
            </Link>
          </div>
        </div>

        <aside className="event-side">
          <div className="stitch-card">
            <span className="stitch-label">NPC liên quan</span>

            <div className="side-list">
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
                <p>Chưa có NPC cho sự kiện này.</p>
              )}
            </div>
          </div>

          <div className="stitch-card">
            <span className="stitch-label">Nhiệm vụ</span>

            <div className="side-list">
              {relatedQuests.length > 0 ? (
                relatedQuests.map((quest) => (
                  <div key={quest.id} className="quest-mini-card">
                    <strong>📜 {quest.title}</strong>
                    <p>{quest.description}</p>
                    <span>+{quest.rewardPoint} điểm</span>
                  </div>
                ))
              ) : (
                <p>Chưa có nhiệm vụ cho sự kiện này.</p>
              )}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default EventDetailPage;
