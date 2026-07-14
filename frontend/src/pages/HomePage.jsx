import { Link } from "react-router-dom";
import "../styles/home.css";

function HomePage() {
  return (
    <main className="page home-page paper-panel">
      <section className="home-hero-upgrade">
        <div className="home-hero-content">
          <span className="stitch-label">Vietnam History Game MVP</span>

          <h1 className="home-main-title">
            Vietnam 1945
            <br />
            Path to Independence
          </h1>

          <p className="home-main-description">
            Khám phá hành trình Cách mạng tháng Tám 1945 thông qua timeline, bản
            đồ 2D, NPC lịch sử, nhiệm vụ học tập và tiến trình mở khóa.
          </p>

          <div className="home-action-row">
            <Link className="stitch-btn" to="/timeline">
              Bắt đầu hành trình
            </Link>

            <Link className="stitch-btn secondary" to="/progress">
              Xem tiến trình
            </Link>
          </div>
        </div>

        <div className="home-game-poster pixel-border">
          <div className="poster-top">
            <span>1945</span>
            <span>Historical Quest</span>
          </div>

          <div className="poster-scene-upgrade">
            <div className="poster-sun" />
            <div className="poster-flag">🇻🇳</div>
            <div className="poster-crowd crowd-a">👥</div>
            <div className="poster-crowd crowd-b">👥</div>
            <div className="poster-crowd crowd-c">👥</div>
            <div className="poster-building building-a" />
            <div className="poster-building building-b" />
            <div className="poster-road" />
          </div>

          <div className="poster-bottom">
            <span>Timeline</span>
            <span>Map</span>
            <span>NPC</span>
            <span>Quest</span>
          </div>
        </div>
      </section>

      <section className="home-feature-grid">
        <article className="home-feature-card stitch-card">
          <div className="feature-icon">📜</div>
          <h3>Timeline lịch sử</h3>
          <p>
            Theo dõi các mốc quan trọng từ tháng 8/1945 đến ngày Quốc khánh 2/9.
          </p>
        </article>

        <article className="home-feature-card stitch-card">
          <div className="feature-icon">🗺️</div>
          <h3>Bản đồ 2D</h3>
          <p>
            Khám phá từng sự kiện qua bản đồ game top-down mang phong cách
            pixel.
          </p>
        </article>

        <article className="home-feature-card stitch-card">
          <div className="feature-icon">🎖️</div>
          <h3>NPC lịch sử</h3>
          <p>
            Trò chuyện với nhân vật lịch sử demo để hiểu thêm bối cảnh sự kiện.
          </p>
        </article>

        <article className="home-feature-card stitch-card">
          <div className="feature-icon">⭐</div>
          <h3>Nhiệm vụ học tập</h3>
          <p>
            Hoàn thành nhiệm vụ, nhận điểm và mở khóa tiến trình hành trình
            1945.
          </p>
        </article>
      </section>
    </main>
  );
}

export default HomePage;
