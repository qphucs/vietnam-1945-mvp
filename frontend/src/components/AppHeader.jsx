import { NavLink } from "react-router-dom";

function AppHeader() {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-icon">⭐</span>
        <span>Vietnam 1945</span>
      </div>

      <nav className="nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Trang chủ
        </NavLink>

        <NavLink
          to="/timeline"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Timeline
        </NavLink>

        <NavLink
          to="/progress"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Tiến trình
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Cài đặt
        </NavLink>
      </nav>
    </header>
  );
}

export default AppHeader;
