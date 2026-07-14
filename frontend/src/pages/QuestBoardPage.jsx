import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getQuests, getQuestsByEventId } from "../services/questService";

function QuestBoardPage() {
  const { eventId } = useParams();

  const [quests, setQuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchQuests() {
      try {
        const data = eventId
          ? await getQuestsByEventId(eventId)
          : await getQuests();

        setQuests(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchQuests();
  }, [eventId]);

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
            Danh sách nhiệm vụ hiện được lấy từ backend Spring Boot thông qua
            API Quest.
          </p>
        </div>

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
              quests.map((quest) => (
                <article key={quest.id} className="quest-card stitch-card">
                  <div>
                    <span className="stitch-label">{quest.status}</span>
                    <h3>📜 {quest.title}</h3>
                    <p>{quest.description}</p>
                  </div>

                  <div className="quest-reward pixel-border">
                    +{quest.rewardPoint} điểm
                  </div>
                </article>
              ))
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

          <Link className="stitch-btn secondary" to="/timeline">
            Quay lại timeline
          </Link>
        </div>
      </section>
    </main>
  );
}

export default QuestBoardPage;
