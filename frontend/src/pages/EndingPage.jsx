import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProgress } from "../services/progressService";
import "../styles/ending.css";

function EndingPage() {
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
      <main className="page ending-page paper-panel">
        <section className="stitch-card">
          <h1 className="stitch-title">Đang kiểm tra tiến trình...</h1>
        </section>
      </main>
    );
  }

  if (error || !progress) {
    return (
      <main className="page ending-page paper-panel">
        <section className="stitch-card">
          <span className="stitch-label">Lỗi dữ liệu</span>
          <h1 className="stitch-title">Không tải được màn kết thúc</h1>
          <p>{error}</p>

          <div className="actions">
            <Link className="stitch-btn" to="/progress">
              Quay lại tiến trình
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const isCompleted = progress.totalPoints >= 100;
  const progressPercent = Math.min(progress.totalPoints, 100);

  return (
    <main className="page ending-page paper-panel">
      <section className="ending-screen-layout">
        <article
          className={`ending-final-card stitch-card ${
            isCompleted ? "completed" : "locked"
          }`}
        >
          <span className="stitch-label">
            {isCompleted ? "Final Mission Complete" : "Final Mission Locked"}
          </span>

          <h1 className="ending-final-title">
            {isCompleted ? "Tuyên ngôn Độc lập" : "Hành trình chưa hoàn tất"}
          </h1>

          <p className="ending-final-subtitle">
            {isCompleted
              ? "Bạn đã hoàn thành hành trình học lịch sử Việt Nam 1945 và mở khóa thời khắc ngày 2/9."
              : "Bạn cần hoàn thành thêm nhiệm vụ để đủ điều kiện mở khóa màn kết thúc."}
          </p>

          <div className="ending-poster-frame pixel-border">
            <div className="ending-poster-scene">
              <div className="ending-sun" />
              <div className="ending-building building-left" />
              <div className="ending-building building-right" />
              <div className="ending-flag">{isCompleted ? "🇻🇳" : "🔒"}</div>
              <div className="ending-crowd crowd-left">👥</div>
              <div className="ending-crowd crowd-center">👥</div>
              <div className="ending-crowd crowd-right">👥</div>
              <div className="ending-ground" />
            </div>

            <div className="ending-poster-caption">
              {isCompleted
                ? "2/9/1945 — Nước Việt Nam Dân chủ Cộng hòa ra đời"
                : "Cần đạt 100 điểm để mở khóa kết thúc"}
            </div>
          </div>

          <section className="ending-stat-grid">
            <article className="ending-stat-card pixel-border">
              <span>Tổng điểm</span>
              <strong>{progress.totalPoints}</strong>
            </article>

            <article className="ending-stat-card pixel-border">
              <span>Nhiệm vụ</span>
              <strong>{progress.completedQuestIds.length}</strong>
            </article>

            <article className="ending-stat-card pixel-border">
              <span>Sự kiện</span>
              <strong>{progress.unlockedEventIds.length}</strong>
            </article>
          </section>

          <div className="ending-progress-box">
            <div className="ending-progress-top">
              <span>Tiến trình mở khóa</span>
              <strong>{progressPercent}%</strong>
            </div>

            <div className="ending-progress-bar pixel-border">
              <div
                className="ending-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="ending-final-message pixel-border">
            {isCompleted ? (
              <p>
                Chúc mừng! Bạn đã đi qua các mốc chính của Cách mạng tháng Tám,
                hoàn thành nhiệm vụ học tập và mở khóa thời khắc lịch sử ngày
                2/9/1945.
              </p>
            ) : (
              <p>
                Hãy quay lại bảng nhiệm vụ, hoàn thành thêm thử thách học tập và
                tích lũy đủ 100 điểm để mở khóa màn kết thúc.
              </p>
            )}
          </div>

          <div className="ending-action-row">
            {isCompleted ? (
              <Link className="stitch-btn" to="/">
                Về trang chủ
              </Link>
            ) : (
              <Link className="stitch-btn" to="/quests">
                Làm nhiệm vụ tiếp
              </Link>
            )}

            <Link className="stitch-btn secondary" to="/progress">
              Xem tiến trình
            </Link>

            <Link className="stitch-btn secondary" to="/timeline">
              Quay lại timeline
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}

export default EndingPage;
