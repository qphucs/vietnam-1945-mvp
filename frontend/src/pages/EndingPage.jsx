import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProgress } from "../services/progressService";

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

  return (
    <main className="page ending-page paper-panel">
      <section className="ending-wrapper">
        <div className="ending-hero stitch-card">
          <span className="stitch-label">
            {isCompleted ? "Hành trình hoàn thành" : "Hành trình chưa hoàn tất"}
          </span>

          <h1 className="stitch-title">
            {isCompleted
              ? "Tuyên ngôn Độc lập — 2/9/1945"
              : "Bạn chưa sẵn sàng đến ngày 2/9/1945"}
          </h1>

          {isCompleted ? (
            <>
              <p className="ending-text">
                Bạn đã hoàn thành các nhiệm vụ quan trọng, tìm hiểu những mốc
                lịch sử chính của Cách mạng tháng Tám và sẵn sàng bước đến thời
                khắc Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng
                trường Ba Đình.
              </p>

              <div className="ending-banner pixel-border">
                🇻🇳 Nước Việt Nam Dân chủ Cộng hòa ra đời
              </div>
            </>
          ) : (
            <>
              <p className="ending-text">
                Bạn cần hoàn thành thêm nhiệm vụ để hiểu rõ hơn bối cảnh, nhân
                vật và ý nghĩa của các sự kiện năm 1945 trước khi mở khóa màn
                kết thúc.
              </p>

              <div className="ending-banner locked pixel-border">
                🔒 Cần đạt 100 điểm để mở khóa kết thúc
              </div>
            </>
          )}

          <section className="progress-grid">
            <article className="progress-card stitch-card">
              <span className="stitch-label">Tổng điểm</span>
              <h2>{progress.totalPoints}</h2>
            </article>

            <article className="progress-card stitch-card">
              <span className="stitch-label">Nhiệm vụ hoàn thành</span>
              <h2>{progress.completedQuestIds.length}</h2>
            </article>

            <article className="progress-card stitch-card">
              <span className="stitch-label">Sự kiện mở khóa</span>
              <h2>{progress.unlockedEventIds.length}</h2>
            </article>
          </section>

          <div className="actions">
            {isCompleted ? (
              <Link className="stitch-btn" to="/">
                Chơi lại từ đầu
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
        </div>
      </section>
    </main>
  );
}

export default EndingPage;
