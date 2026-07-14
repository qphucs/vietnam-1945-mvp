import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <main className="page">
      <section className="card">
        <h1 className="title">Đăng nhập</h1>
        <p>
          MVP hiện tại cho phép dùng tài khoản demo để vào trải nghiệm nhanh.
        </p>

        <div className="actions">
          <Link className="btn" to="/">
            Vào bằng tài khoản demo
          </Link>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
