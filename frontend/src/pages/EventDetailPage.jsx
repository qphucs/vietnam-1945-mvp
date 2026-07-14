import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEventById } from "../services/eventService";
import { getNpcsByEventId } from "../services/npcService";
import { getQuestsByEventId } from "../services/questService";
import "../styles/event-detail.css";

function EventDetailPage() {
  const { id } = useParams();
  const eventId = Number(id);

  const [event, setEvent] = useState(null);
  const [relatedNpcs, setRelatedNpcs] = useState([]);
  const [relatedQuests, setRelatedQuests] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEventDetail() {
      try {
        const [eventData, npcData, questData] = await Promise.all([
          getEventById(eventId),
          getNpcsByEventId(eventId),
          getQuestsByEventId(eventId),
        ]);

        setEvent(eventData);
        setRelatedNpcs(npcData);
        setRelatedQuests(questData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEventDetail();
  }, [eventId]);

  if (loading) {
    return (
      <main className="page event-detail-page paper-panel">
        <section className="stitch-card">
          <h1 className="stitch-title">Đang tải hồ sơ sự kiện...</h1>
        </section>
      </main>
    );
  }

  if (error || !event) {
    return (
      <main className="page event-detail-page paper-panel">
        <section className="stitch-card">
          <span className="stitch-label">Lỗi dữ liệu</span>
          <h1 className="stitch-title">Không tìm thấy sự kiện</h1>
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

  const mainNpc = relatedNpcs[0];

  return (
    <main className="page event-detail-page paper-panel">
      <section className="event-briefing-layout">
        <article className="event-briefing-main stitch-card">
          <div className="event-briefing-top">
            <span className="stitch-label">Mission Briefing</span>
            <span className="event-id-badge pixel-border">
              EVENT #{event.id}
            </span>
          </div>

          <h1 className="event-briefing-title">{event.title}</h1>

          <div className="event-briefing-meta">
            <span>📅 {event.date}</span>
            <span>📍 {event.location}</span>
            <span>⭐ Historical Quest</span>
          </div>

          <div className="event-briefing-document">
            <h3>Hồ sơ lịch sử</h3>
            <p>{event.fullDescription}</p>
          </div>

          <div className="event-briefing-objective pixel-border">
            <strong>Mục tiêu khám phá</strong>
            <p>
              Đọc hồ sơ sự kiện, vào bản đồ 2D, gặp NPC lịch sử và hoàn thành
              nhiệm vụ để tăng tiến trình hành trình 1945.
            </p>
          </div>

          <div className="event-briefing-actions">
            <Link className="stitch-btn" to={`/map/${event.id}`}>
              Vào bản đồ 2D
            </Link>

            {mainNpc && (
              <Link className="stitch-btn secondary" to={`/chat/${mainNpc.id}`}>
                Gặp NPC
              </Link>
            )}

            <Link className="stitch-btn secondary" to={`/quests/${event.id}`}>
              Mở nhiệm vụ
            </Link>
          </div>
        </article>

        <aside className="event-briefing-side">
          <section className="event-side-card stitch-card">
            <span className="stitch-label">NPC liên quan</span>

            <div className="event-side-list">
              {relatedNpcs.length > 0 ? (
                relatedNpcs.map((npc) => (
                  <Link
                    key={npc.id}
                    className="event-npc-card"
                    to={`/chat/${npc.id}`}
                  >
                    <div className="event-npc-avatar pixel-border">
                      {npc.avatar}
                    </div>

                    <div>
                      <h3>{npc.name}</h3>
                      <p>{npc.role}</p>
                    </div>
                  </Link>
                ))
              ) : (
                <p>Chưa có NPC cho sự kiện này.</p>
              )}
            </div>
          </section>

          <section className="event-side-card stitch-card">
            <span className="stitch-label">Nhiệm vụ</span>

            <div className="event-side-list">
              {relatedQuests.length > 0 ? (
                relatedQuests.map((quest) => (
                  <div key={quest.id} className="event-quest-card">
                    <div>
                      <h3>📜 {quest.title}</h3>
                      <p>{quest.description}</p>
                    </div>

                    <span className="quest-point-badge pixel-border">
                      +{quest.rewardPoint}
                    </span>
                  </div>
                ))
              ) : (
                <p>Chưa có nhiệm vụ cho sự kiện này.</p>
              )}
            </div>

            <Link
              className="stitch-btn secondary full-width"
              to={`/quests/${event.id}`}
            >
              Xem bảng nhiệm vụ
            </Link>
          </section>

          <section className="event-side-card event-status-panel stitch-card">
            <span className="stitch-label">Trạng thái</span>
            <h3>Sẵn sàng khám phá</h3>
            <p>
              Sự kiện đã được mở trong timeline. Hãy hoàn thành nhiệm vụ để cập
              nhật tiến trình.
            </p>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default EventDetailPage;
