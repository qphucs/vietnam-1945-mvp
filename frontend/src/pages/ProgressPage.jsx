import { Link } from "react-router-dom";
import { historicalEvents, quests, userProgress } from "../data/mockData";

function ProgressPage() {
  const completedEvents = historicalEvents.filter((event) =>
    userProgress.completedEvents.includes(event.id),
  );

  const completedQuests = quests.filter((quest) =>
    userProgress.completedQuests.includes(quest.id),
  );

  const progressPercent = Math.round(
    (completedEvents.length / historicalEvents.length) * 100,
  );

  return (
    <main className="page progress-page paper-panel">
      <section className="progress-layout">
        <div className="progress-main stitch-card">
          <span className="stitch-label">Nhật ký hành trình</span>

          <h1 className="stitch-title">Tiến trình học tập</h1>

          <p>
            Theo dõi các sự kiện đã khám phá, nhiệm vụ đã hoàn thành và điểm số
            hiện tại của bạn trong hành trình lịch sử Việt Nam 1945.
          </p>

          <div className="progress-bar pixel-border">
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <p>
            <strong>Hoàn thành:</strong> {progressPercent}%
          </p>

          <div className="progress-stats">
            <div>
              <strong>{completedEvents.length}</strong>
              <span>Sự kiện đã học</span>
            </div>

            <div>
              <strong>{completedQuests.length}</strong>
              <span>Nhiệm vụ hoàn thành</span>
            </div>

            <div>
              <strong>{userProgress.totalScore}</strong>
              <span>Điểm hiện tại</span>
            </div>
          </div>

          <h2>Nhật ký sự kiện</h2>

          <div className="journal-list">
            {completedEvents.length > 0 ? (
              completedEvents.map((event) => (
                <article key={event.id} className="journal-card pixel-border">
                  <div className="journal-date">{event.date}</div>

                  <div>
                    <h3>{event.title}</h3>
                    <p>{event.shortDescription}</p>
                    <span>📍 {event.location}</span>
                  </div>
                </article>
              ))
            ) : (
              <p>Bạn chưa hoàn thành sự kiện nào.</p>
            )}
          </div>

          <div className="actions">
            <Link className="stitch-btn" to="/timeline">
              Tiếp tục hành trình
            </Link>

            <Link className="stitch-btn secondary" to="/ending">
              Xem kết thúc demo
            </Link>
          </div>
        </div>

        <aside className="progress-side stitch-card">
          <span className="stitch-label">Nhiệm vụ đã hoàn thành</span>

          {completedQuests.length > 0 ? (
            completedQuests.map((quest) => (
              <div key={quest.id} className="completed-quest">
                <strong>✅ {quest.title}</strong>
                <p>+{quest.rewardPoint} điểm</p>
              </div>
            ))
          ) : (
            <p>Chưa có nhiệm vụ nào hoàn thành.</p>
          )}

          <div className="event-warning pixel-border">
            <strong>Ghi chú MVP:</strong>
            <p>
              Hiện tại dữ liệu tiến trình là mock data. Khi làm backend, phần
              này sẽ lưu theo tài khoản người dùng thật.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default ProgressPage;
