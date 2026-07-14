import { Link } from "react-router-dom";

function SettingsPage() {
  return (
    <main className="page settings-page paper-panel">
      <section className="settings-layout">
        <div className="settings-main stitch-card">
          <span className="stitch-label">System Settings</span>

          <h1 className="stitch-title">Cài đặt hệ thống</h1>

          <p>
            Một số tùy chọn cơ bản cho bản demo MVP. Các thiết lập này hiện chỉ
            mang tính giao diện và sẽ được xử lý thật khi có backend.
          </p>

          <div className="setting-list">
            <div className="setting-item pixel-border">
              <div>
                <strong>Âm thanh nền</strong>
                <p>Bật/tắt âm thanh trong hành trình.</p>
              </div>

              <button className="setting-toggle">Bật</button>
            </div>

            <div className="setting-item pixel-border">
              <div>
                <strong>Chế độ hiển thị</strong>
                <p>Giao diện heritage pixel mặc định.</p>
              </div>

              <button className="setting-toggle">Mặc định</button>
            </div>

            <div className="setting-item pixel-border">
              <div>
                <strong>Tài khoản demo</strong>
                <p>Người dùng đang trải nghiệm với dữ liệu mẫu.</p>
              </div>

              <button className="setting-toggle">Demo</button>
            </div>
          </div>

          <div className="actions">
            <Link className="stitch-btn" to="/">
              Quay về trang chủ
            </Link>

            <Link className="stitch-btn secondary" to="/login">
              Đăng xuất demo
            </Link>
          </div>
        </div>

        <aside className="settings-side stitch-card">
          <span className="stitch-label">MVP Note</span>

          <h3>Chưa làm trong bản đầu tiên</h3>

          <ul className="document-text">
            <li>Đăng nhập thật</li>
            <li>Lưu setting vào database</li>
            <li>Âm thanh nền thật</li>
            <li>Đổi theme nâng cao</li>
            <li>Phân quyền admin</li>
          </ul>
        </aside>
      </section>
    </main>
  );
}

export default SettingsPage;
