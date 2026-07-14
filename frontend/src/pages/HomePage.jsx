import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main className="page home-page paper-panel">
      <section className="home-hero pixel-panel">
        <div className="home-content">
          <span className="stitch-label">Historical Learning MVP</span>

          <h1 className="home-title">
            Vietnam 1945:
            <br />
            Path to Independence
          </h1>

          <p className="home-description">
            Khám phá hành trình Cách mạng tháng Tám và Quốc khánh 2/9 thông qua
            timeline, bản đồ 2D, NPC AI và nhiệm vụ lịch sử tương tác.
          </p>

          <div className="actions">
            <Link className="stitch-btn" to="/timeline">
              Bắt đầu hành trình
            </Link>

            <Link className="stitch-btn secondary" to="/login">
              Đăng nhập demo
            </Link>
          </div>
        </div>

        <div className="home-poster pixel-border">
          <div className="poster-badge">1945</div>
          <div className="poster-scene">
            <span>🏛️</span>
            <span>🇻🇳</span>
            <span>📜</span>
          </div>
          <p>Độc lập - Tự do - Hạnh phúc</p>
        </div>
      </section>

      <section className="home-features">
        <div className="stitch-card">
          <h3>📍 Timeline lịch sử</h3>
          <p>Theo dõi các mốc quan trọng từ 15/8 đến 2/9/1945.</p>
        </div>

        <div className="stitch-card">
          <h3>🗺️ Bản đồ 2D</h3>
          <p>Khám phá từng sự kiện qua không gian game top-down đơn giản.</p>
        </div>

        <div className="stitch-card">
          <h3>🎖️ NPC AI</h3>
          <p>Trò chuyện với nhân vật lịch sử để hiểu sâu hơn về bối cảnh.</p>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
