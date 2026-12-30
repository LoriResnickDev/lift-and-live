import { Link, NavLink, Outlet } from "react-router-dom";
import contextualLinkStyles from "../design-system/styles/ContextualLink.module.css";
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
        </nav>
      </header>

      <main className="appMain">
        <Outlet />
      </main>

      <footer className="appFooter">
        <p className="footerCopyright">© 2026 Lori Resnick</p>
        <nav className="footerLinks" aria-label="Safety and privacy">
          <Link to="/safety-privacy#exercise-safety" className={contextualLinkStyles.link}>
            Exercise safety
          </Link>
          <Link to="/safety-privacy#privacy" className={contextualLinkStyles.link}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
