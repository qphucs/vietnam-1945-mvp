import { Link } from "react-router-dom";
import { historicalEvents, quests, userProgress } from "../data/mockData";

function EndingPage() {
  return (
    <main className="page ending-page paper-panel">
      <section className="ending-card pixel-panel">
        <span className="stitch-label">Demo Complete</span>

        <h1 className="ending-title">Kết thúc hành trình</h1>

        <p className="ending-text">
          Chúc mừng! Bạn đã hoàn thành bản demo hành trình lịch sử Việt Nam
          1945. Đây là bước đầu tiên để biến việc học lịch sử thành một trải
          nghiệm nhập vai, trực quan và dễ nhớ hơn.
        </p>

        <div className="ending-stats">
          <div>
            <strong>{userProgress.completedEvents.length}</strong>
            <span>/{historicalEvents.length} sự kiện</span>
          </div>

          <div>
            <strong>{userProgress.completedQuests.length}</strong>
            <span>/{quests.length} nhiệm vụ</span>
          </div>

          <div>
            <strong>{userProgress.totalScore}</strong>
            <span>điểm</span>
          </div>
        </div>

        <div className="ending-poster pixel-border">
          <div>🇻🇳</div>
          <h2>Độc lập - Tự do - Hạnh phúc</h2>
          <p>Vietnam 1945: Path to Independence</p>
        </div>

        <div className="actions ending-actions">
          <Link className="stitch-btn" to="/">
            Quay về trang chủ
          </Link>

          <Link className="stitch-btn secondary" to="/timeline">
            Chơi lại timeline
          </Link>

          <Link className="stitch-btn secondary" to="/progress">
            Xem tiến trình
          </Link>
        </div>
      </section>
    </main>
  );
}

export default EndingPage;
