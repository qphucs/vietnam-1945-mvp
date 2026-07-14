import { Link } from "react-router-dom";
import "../styles/login.css";

function LoginPage() {
  return (
    <main className="page login-page paper-panel">
      <section className="login-layout">
        <article className="login-intro stitch-card">
          <span className="stitch-label">Demo Access</span>

          <h1 className="login-title">
            Vietnam 1945
            <br />
            Learning Quest
          </h1>

          <p>
            Đây là màn đăng nhập demo cho MVP. Giai đoạn hiện tại chưa có tài
            khoản thật, dữ liệu người học đang dùng progress demo từ backend.
          </p>

          <div className="login-poster pixel-border">
            <div className="login-flag">🇻🇳</div>
            <div className="login-player">🧑‍🎓</div>
            <div className="login-npc">🎖️</div>
            <div className="login-road" />
          </div>
        </article>

        <article className="login-card stitch-card">
          <span className="stitch-label">Player Login</span>

          <h2>Vào hành trình</h2>

          <form className="login-form">
            <label>
              Tên người học
              <input type="text" value="Demo Student" readOnly />
            </label>

            <label>
              Chế độ
              <input type="text" value="MVP Demo Mode" readOnly />
            </label>

            <Link className="stitch-btn full-width" to="/timeline">
              Bắt đầu demo
            </Link>

            <Link className="stitch-btn secondary full-width" to="/">
              Quay lại trang chủ
            </Link>
          </form>

          <div className="login-note pixel-border">
            <strong>Ghi chú:</strong>
            <p>
              Đăng nhập thật sẽ được thêm sau khi tích hợp User, SQL Server và
              Spring Security.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

export default LoginPage;
