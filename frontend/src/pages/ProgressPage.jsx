import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProgress } from "../services/progressService";

function ProgressPage() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProgress() {
      try {
        const data = await getProgress();
        setProgress(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProgress();
  }, []);

  if (loading) {
    return (
      <main className="page progress-page paper-panel">
        <section className="stitch-card">
          <h1 className="stitch-title">Đang tải tiến trình...</h1>
        </section>
      </main>
    );
  }

  if (error || !progress) {
    return (
      <main className="page progress-page paper-panel">
        <section className="stitch-card">
          <span className="stitch-label">Lỗi dữ liệu</span>
          <h1 className="stitch-title">Không tải được tiến trình</h1>
          <p>{error}</p>
          <p>Hãy kiểm tra backend có đang chạy ở port 8080 không.</p>
        </section>
      </main>
    );
  }

  const completedCount = progress.completedQuestIds.length;
  const unlockedCount = progress.unlockedEventIds.length;

  return (
    <main className="page progress-page paper-panel">
      <section className="progress-wrapper">
        <div className="section-header stitch-card">
          <span className="stitch-label">Tiến trình học tập</span>

          <h1 className="stitch-title">Nhật ký hành trình 1945</h1>

          <p>
            Dữ liệu tiến trình hiện được lấy từ backend Spring Boot thông qua
            API
            <strong> /api/progress</strong>.
          </p>
        </div>

        <section className="progress-grid">
          <article className="progress-card stitch-card">
            <span className="stitch-label">Tổng điểm</span>
            <h2>{progress.totalPoints}</h2>
            <p>Điểm học tập đã đạt được từ nhiệm vụ.</p>
          </article>

          <article className="progress-card stitch-card">
            <span className="stitch-label">Nhiệm vụ hoàn thành</span>
            <h2>{completedCount}</h2>
            <p>Số nhiệm vụ bạn đã hoàn thành.</p>
          </article>

          <article className="progress-card stitch-card">
            <span className="stitch-label">Sự kiện mở khóa</span>
            <h2>{unlockedCount}</h2>
            <p>Các mốc lịch sử đã được mở trong hành trình.</p>
          </article>
        </section>

        <section className="stitch-card">
          <span className="stitch-label">Giai đoạn hiện tại</span>
          <h2>{progress.currentStage}</h2>

          <div className="progress-bar pixel-border">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(progress.totalPoints, 100)}%`,
              }}
            />
          </div>

          <p>{Math.min(progress.totalPoints, 100)}% tiến trình demo</p>
        </section>

        <section className="stitch-card">
          <span className="stitch-label">Dữ liệu backend</span>

          <p>
            <strong>Nhiệm vụ đã hoàn thành:</strong>{" "}
            {progress.completedQuestIds.length > 0
              ? progress.completedQuestIds.join(", ")
              : "Chưa có"}
          </p>

          <p>
            <strong>Sự kiện đã mở khóa:</strong>{" "}
            {progress.unlockedEventIds.join(", ")}
          </p>
        </section>

        <div className="actions">
          <Link className="stitch-btn" to="/quests">
            Làm nhiệm vụ
          </Link>

          <Link className="stitch-btn secondary" to="/timeline">
            Quay lại timeline
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ProgressPage;
