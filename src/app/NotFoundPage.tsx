import { Link } from "react-router-dom";
import contextualLinkStyles from "../design-system/styles/ContextualLink.module.css";
import pageHeadingStyles from "../design-system/styles/PageHeading.module.css";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <section className={styles.notice}>
      <h1 className={pageHeadingStyles.pageHeading}>Page not found</h1>
      <p>The page you’re looking for may have moved or been removed.</p>
      <div className={styles.links}>
        <Link to="/profile" className={contextualLinkStyles.link}>
          Go to Profile
        </Link>
        <Link to="/plan" className={contextualLinkStyles.link}>
          View your plan
        </Link>
      </div>
    </section>
  );
}
