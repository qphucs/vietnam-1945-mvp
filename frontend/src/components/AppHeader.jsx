import { NavLink } from "react-router-dom";
import "../styles/header.css";

function AppHeader() {
  return (
    <header className="game-header">
      <NavLink className="game-brand" to="/">
        <div className="brand-emblem pixel-border">🇻🇳</div>

        <div>
          <strong>Vietnam 1945</strong>
          <span>Path to Independence</span>
        </div>
      </NavLink>

      <nav className="game-nav">
        <NavLink to="/timeline">Timeline</NavLink>
        <NavLink to="/quests">Quest</NavLink>
        <NavLink to="/progress">Progress</NavLink>
        <NavLink to="/ending">Ending</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </header>
  );
}

export default AppHeader;
