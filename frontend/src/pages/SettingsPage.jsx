import { Link } from "react-router-dom";
import "../styles/settings.css";

function SettingsPage() {
  return (
    <main className="page settings-page paper-panel">
      <section className="settings-layout-upgrade">
        <article className="settings-main stitch-card">
          <span className="stitch-label">System Settings</span>

          <h1 className="settings-title">Cài đặt hệ thống</h1>

          <p>
            Đây là màn cài đặt demo cho MVP. Các tùy chọn bên dưới mô phỏng cấu
            hình trải nghiệm học lịch sử.
          </p>

          <div className="settings-list-upgrade">
            <div className="setting-row pixel-border">
              <div>
                <strong>Chế độ học</strong>
                <p>Timeline + Map + NPC + Quest</p>
              </div>
              <span>Demo</span>
            </div>

            <div className="setting-row pixel-border">
              <div>
                <strong>Dữ liệu</strong>
                <p>Backend Spring Boot in-memory data</p>
              </div>
              <span>RAM</span>
            </div>

            <div className="setting-row pixel-border">
              <div>
                <strong>NPC Chat</strong>
                <p>Phản hồi demo từ backend Chat API</p>
              </div>
              <span>API</span>
            </div>

            <div className="setting-row pixel-border">
              <div>
                <strong>Giao diện</strong>
                <p>Heritage pixel / historical game UI</p>
              </div>
              <span>Active</span>
            </div>
          </div>
        </article>

        <aside className="settings-side-upgrade">
          <section className="settings-card stitch-card">
            <span className="stitch-label">MVP Status</span>

            <div className="settings-status-emblem pixel-border">⚙️</div>

            <h2>Demo Ready</h2>

            <p>Dự án hiện đã có frontend, backend, API và flow demo đầy đủ.</p>
          </section>

          <section className="settings-card stitch-card">
            <span className="stitch-label">Điều hướng</span>

            <div className="settings-actions">
              <Link className="stitch-btn" to="/timeline">
                Timeline
              </Link>

              <Link className="stitch-btn secondary" to="/progress">
                Progress
              </Link>

              <Link className="stitch-btn secondary" to="/">
                Trang chủ
              </Link>
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default SettingsPage;
