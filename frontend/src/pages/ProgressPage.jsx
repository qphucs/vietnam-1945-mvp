import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProgress } from "../services/progressService";
import "../styles/progress.css";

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
  const progressPercent = Math.min(progress.totalPoints, 100);

  return (
    <main className="page progress-page paper-panel">
      <section className="progress-dashboard-layout">
        <section className="progress-main">
          <div className="progress-hero stitch-card">
            <span className="stitch-label">Player Progress</span>

            <h1 className="progress-main-title">
              Nhật ký hành trình
              <br />
              Vietnam 1945
            </h1>

            <p>
              Theo dõi điểm học tập, nhiệm vụ đã hoàn thành và các mốc lịch sử
              đã được mở khóa trong hành trình Cách mạng tháng Tám.
            </p>
          </div>

          <section className="progress-stat-grid">
            <article className="progress-stat-card stitch-card">
              <span className="stitch-label">Tổng điểm</span>
              <h2>{progress.totalPoints}</h2>
              <p>Điểm nhận được từ các nhiệm vụ học tập.</p>
            </article>

            <article className="progress-stat-card stitch-card">
              <span className="stitch-label">Nhiệm vụ</span>
              <h2>{completedCount}</h2>
              <p>Số nhiệm vụ đã hoàn thành trong hành trình.</p>
            </article>

            <article className="progress-stat-card stitch-card">
              <span className="stitch-label">Sự kiện</span>
              <h2>{unlockedCount}</h2>
              <p>Các mốc lịch sử hiện đã được mở khóa.</p>
            </article>
          </section>

          <section className="progress-stage-card stitch-card">
            <div className="progress-stage-top">
              <div>
                <span className="stitch-label">Giai đoạn hiện tại</span>
                <h2>{progress.currentStage}</h2>
              </div>

              <div className="progress-percent-badge pixel-border">
                {progressPercent}%
              </div>
            </div>

            <div className="progress-big-bar pixel-border">
              <div
                className="progress-big-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p>
              Cần đạt 100 điểm để mở khóa đầy đủ màn kết thúc hành trình
              2/9/1945.
            </p>
          </section>

          <section className="progress-journal-card stitch-card">
            <span className="stitch-label">Dữ liệu hành trình</span>

            <div className="progress-journal-list">
              <div className="progress-journal-item">
                <strong>Nhiệm vụ đã hoàn thành</strong>
                <p>
                  {progress.completedQuestIds.length > 0
                    ? progress.completedQuestIds.join(", ")
                    : "Chưa có nhiệm vụ nào được hoàn thành"}
                </p>
              </div>

              <div className="progress-journal-item">
                <strong>Sự kiện đã mở khóa</strong>
                <p>{progress.unlockedEventIds.join(", ")}</p>
              </div>

              <div className="progress-journal-item">
                <strong>Ghi chú MVP</strong>
                <p>
                  Tiến trình hiện đang lưu trong RAM backend. Khi restart
                  backend, điểm sẽ reset. Giai đoạn sau sẽ lưu bằng SQL Server.
                </p>
              </div>
            </div>
          </section>
        </section>

        <aside className="progress-side">
          <section className="progress-rank-card stitch-card">
            <span className="stitch-label">Rank Demo</span>

            <div className="progress-rank-emblem pixel-border">
              {progress.totalPoints >= 100 ? "🏆" : "🎖️"}
            </div>

            <h2>
              {progress.totalPoints >= 100
                ? "Người hoàn thành hành trình"
                : "Người học lịch sử"}
            </h2>

            <p>
              Hoàn thành thêm nhiệm vụ để tăng điểm và mở khóa kết thúc hành
              trình.
            </p>
          </section>

          <section className="progress-action-card stitch-card">
            <span className="stitch-label">Điều hướng</span>

            <div className="progress-action-list">
              <Link className="stitch-btn" to="/quests">
                Làm nhiệm vụ
              </Link>

              <Link className="stitch-btn secondary" to="/timeline">
                Quay lại timeline
              </Link>

              <Link className="stitch-btn secondary" to="/ending">
                Xem màn kết thúc
              </Link>
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default ProgressPage;
