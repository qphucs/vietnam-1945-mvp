import { Outlet } from "react-router-dom";
import AppHeader from "../components/AppHeader";

function MainLayout() {
  return (
    <div className="app-shell">
      <AppHeader />
      <Outlet />
    </div>
  );
}

export default MainLayout;
