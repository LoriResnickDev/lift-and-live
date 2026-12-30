import { NavLink, Outlet } from "react-router-dom";
import focusStyles from "../design-system/styles/FocusRing.module.css";
import "./Layout.css";

const navTabClass = `navTab ${focusStyles.focusRing}`;

export default function Layout() {
  return (
    <div className="appContainer">
      <header className="appHeader">
        <div className="brandCentered">
          <img src="/liftAndLive-logo.png" alt="Lift & Live" className="brandLogo" />
        </div>

        <nav className="navTabs navTabsCentered">
          <NavLink
            to="/profile"
            className={({ isActive }) => (isActive ? `${navTabClass} navTabActive` : navTabClass)}
          >
            Profile
          </NavLink>

          <NavLink
            to="/plan"
            className={({ isActive }) => (isActive ? `${navTabClass} navTabActive` : navTabClass)}
          >
            Plan
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? `${navTabClass} navTabActive` : navTabClass)}
          >
            Dashboard
          </NavLink>
        </nav>
      </header>

      <main className="appMain">
        <Outlet />
      </main>
    </div>
  );
}
