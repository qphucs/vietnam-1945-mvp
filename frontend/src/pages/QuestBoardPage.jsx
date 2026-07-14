import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getQuests, getQuestsByEventId } from "../services/questService";
import { completeQuest, getProgress } from "../services/progressService";
import "../styles/quest.css";

function QuestBoardPage() {
  const { eventId } = useParams();

  const [quests, setQuests] = useState([]);
  const [progress, setProgress] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [questData, progressData] = await Promise.all([
          eventId ? getQuestsByEventId(eventId) : getQuests(),
          getProgress(),
        ]);

        setQuests(questData);
        setProgress(progressData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [eventId]);

  async function handleCompleteQuest(quest) {
    try {
      const updatedProgress = await completeQuest({
        questId: quest.id,
        eventId: quest.eventId,
        rewardPoint: quest.rewardPoint,
      });

      setProgress(updatedProgress);
      setSuccessMessage(`Đã hoàn thành nhiệm vụ: ${quest.title}`);
    } catch (err) {
      setError(err.message);
    }
  }

  function isQuestCompleted(questId) {
    return progress?.completedQuestIds?.includes(questId);
  }

  return (
    <main className="page quest-board-page paper-panel">
      <section className="quest-board-layout">
        <section className="quest-board-main">
          <div className="quest-board-hero stitch-card">
            <span className="stitch-label">Mission Board</span>

            <h1 className="quest-board-title">
              {eventId
                ? `Nhiệm vụ sự kiện #${eventId}`
                : "Bảng nhiệm vụ hành trình 1945"}
            </h1>

            <p>
              Hoàn thành nhiệm vụ để nhận điểm học tập, mở khóa tiến trình và
              tiến gần hơn đến màn kết thúc ngày 2/9/1945.
            </p>
          </div>

          {successMessage && (
            <div className="quest-success-card stitch-card">
              <strong>✅ Hoàn thành</strong>
              <p>{successMessage}</p>
            </div>
          )}

          {loading && (
            <div className="stitch-card">
              <p>Đang tải nhiệm vụ...</p>
            </div>
          )}

          {error && (
            <div className="stitch-card">
              <h3>Lỗi tải nhiệm vụ</h3>
              <p>{error}</p>
              <p>Hãy kiểm tra backend có đang chạy ở port 8080 không.</p>
            </div>
          )}

          {!loading && !error && (
            <div className="quest-mission-list">
              {quests.length > 0 ? (
                quests.map((quest, index) => {
                  const completed = isQuestCompleted(quest.id);

                  return (
                    <article
                      key={quest.id}
                      className={`quest-mission-card ${
                        completed ? "completed" : ""
                      }`}
                    >
                      <div className="quest-mission-number pixel-border">
                        {completed ? "✓" : String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="quest-mission-content stitch-card">
                        <div className="quest-mission-top">
                          <span className="stitch-label">
                            {completed ? "Completed" : quest.status}
                          </span>

                          <span className="quest-reward-badge pixel-border">
                            +{quest.rewardPoint} điểm
                          </span>
                        </div>

                        <h2>{quest.title}</h2>

                        <p>{quest.description}</p>

                        <div className="quest-mission-footer">
                          <span>🎯 Event #{quest.eventId}</span>

                          <button
                            className="stitch-btn"
                            type="button"
                            disabled={completed}
                            onClick={() => handleCompleteQuest(quest)}
                          >
                            {completed ? "Đã hoàn thành" : "Hoàn thành"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="stitch-card">
                  <p>Chưa có nhiệm vụ cho sự kiện này.</p>
                </div>
              )}
            </div>
          )}
        </section>

        <aside className="quest-board-side">
          <section className="quest-progress-panel stitch-card">
            <span className="stitch-label">Tiến trình hiện tại</span>

            {progress ? (
              <>
                <h2>{progress.totalPoints} điểm</h2>
                <p>{progress.currentStage}</p>

                <div className="quest-progress-bar pixel-border">
                  <div
                    className="quest-progress-fill"
                    style={{
                      width: `${Math.min(progress.totalPoints, 100)}%`,
                    }}
                  />
                </div>

                <p>
                  Đã hoàn thành:{" "}
                  <strong>{progress.completedQuestIds.length}</strong> nhiệm vụ
                </p>
              </>
            ) : (
              <p>Đang tải tiến trình...</p>
            )}
          </section>

          <section className="quest-guide-panel stitch-card">
            <span className="stitch-label">Hướng dẫn</span>

            <ol>
              <li>Đọc nội dung nhiệm vụ.</li>
              <li>Bấm hoàn thành để nhận điểm.</li>
              <li>Vào tiến trình để xem trạng thái.</li>
              <li>Đủ điểm sẽ mở màn kết thúc.</li>
            </ol>
          </section>

          <section className="quest-navigation-panel stitch-card">
            <span className="stitch-label">Điều hướng</span>

            <div className="quest-side-actions">
              {eventId && (
                <Link
                  className="stitch-btn secondary"
                  to={`/events/${eventId}`}
                >
                  Quay lại sự kiện
                </Link>
              )}

              <Link className="stitch-btn secondary" to="/progress">
                Xem tiến trình
              </Link>

              <Link className="stitch-btn secondary" to="/timeline">
                Quay lại timeline
              </Link>
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default QuestBoardPage;
