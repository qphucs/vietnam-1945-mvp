import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getQuests, getQuestsByEventId } from "../services/questService";
import { completeQuest, getProgress } from "../services/progressService";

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
      <section className="quest-board-wrapper">
        <div className="section-header stitch-card">
          <span className="stitch-label">Bảng nhiệm vụ</span>

          <h1 className="stitch-title">
            {eventId
              ? `Nhiệm vụ cho sự kiện #${eventId}`
              : "Tất cả nhiệm vụ học tập"}
          </h1>

          <p>
            Bấm hoàn thành nhiệm vụ để backend cập nhật điểm và tiến trình học
            tập.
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

        {successMessage && (
          <div className="stitch-card">
            <p>✅ {successMessage}</p>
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
          <div className="quest-list">
            {quests.length > 0 ? (
              quests.map((quest) => {
                const completed = isQuestCompleted(quest.id);

                return (
                  <article key={quest.id} className="quest-card stitch-card">
                    <div>
                      <span className="stitch-label">
                        {completed ? "completed" : quest.status}
                      </span>

                      <h3>📜 {quest.title}</h3>
                      <p>{quest.description}</p>
                    </div>

                    <div className="quest-actions">
                      <div className="quest-reward pixel-border">
                        +{quest.rewardPoint} điểm
                      </div>

                      <button
                        className="stitch-btn"
                        type="button"
                        disabled={completed}
                        onClick={() => handleCompleteQuest(quest)}
                      >
                        {completed ? "Đã hoàn thành" : "Hoàn thành"}
                      </button>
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

        <div className="actions">
          {eventId && (
            <Link className="stitch-btn secondary" to={`/events/${eventId}`}>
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
    </main>
  );
}

export default QuestBoardPage;
