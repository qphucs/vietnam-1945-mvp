import { Link, useParams } from "react-router-dom";
import { historicalEvents, quests } from "../data/mockData";

function QuestBoardPage() {
  const { eventId } = useParams();
  const currentEventId = Number(eventId);

  const event = historicalEvents.find((item) => item.id === currentEventId);
  const relatedQuests = currentEventId
    ? quests.filter((quest) => quest.eventId === currentEventId)
    : quests;

  const totalReward = relatedQuests.reduce(
    (sum, quest) => sum + quest.rewardPoint,
    0,
  );

  return (
    <main className="page quest-page paper-panel">
      <section className="quest-layout">
        <div className="quest-main stitch-card">
          <span className="stitch-label">Quest Board</span>

          <h1 className="stitch-title">Bảng nhiệm vụ lịch sử</h1>

          {event ? (
            <p>
              <strong>Sự kiện:</strong> {event.title} — {event.date}
            </p>
          ) : (
            <p>Danh sách toàn bộ nhiệm vụ trong hành trình.</p>
          )}

          <div className="quest-summary">
            <div>
              <strong>{relatedQuests.length}</strong>
              <span>Nhiệm vụ</span>
            </div>

            <div>
              <strong>{totalReward}</strong>
              <span>Điểm thưởng</span>
            </div>

            <div>
              <strong>Demo</strong>
              <span>Trạng thái</span>
            </div>
          </div>

          <div className="quest-list">
            {relatedQuests.length > 0 ? (
              relatedQuests.map((quest, index) => {
                const isLocked = quest.status === "locked";

                return (
                  <article
                    key={quest.id}
                    className={`quest-card pixel-border ${
                      isLocked ? "locked" : ""
                    }`}
                  >
                    <div className="quest-number">#{index + 1}</div>

                    <div className="quest-content">
                      <h3>📜 {quest.title}</h3>
                      <p>{quest.description}</p>

                      <div className="quest-meta">
                        <span>+{quest.rewardPoint} điểm</span>
                        <span>{isLocked ? "Chưa mở khóa" : "Có thể làm"}</span>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <p>Chưa có nhiệm vụ cho sự kiện này.</p>
            )}
          </div>

          <div className="actions">
            <Link className="stitch-btn" to="/progress">
              Hoàn thành nhiệm vụ demo
            </Link>

            {event && (
              <Link className="stitch-btn secondary" to={`/map/${event.id}`}>
                Quay lại bản đồ
              </Link>
            )}

            <Link className="stitch-btn secondary" to="/timeline">
              Timeline
            </Link>
          </div>
        </div>

        <aside className="quest-side stitch-card">
          <span className="stitch-label">Hướng dẫn</span>

          <h3>Cách hoàn thành</h3>

          <ol className="document-text">
            <li>Đọc thông tin sự kiện.</li>
            <li>Gặp NPC liên quan trên bản đồ.</li>
            <li>Đặt câu hỏi hoặc đọc tư liệu.</li>
            <li>Bấm hoàn thành nhiệm vụ demo.</li>
          </ol>

          <div className="event-warning pixel-border">
            <strong>Lưu ý MVP:</strong>
            <p>
              Hiện tại tiến trình đang dùng dữ liệu mẫu. Sau này backend sẽ lưu
              trạng thái hoàn thành thật theo tài khoản người dùng.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default QuestBoardPage;
