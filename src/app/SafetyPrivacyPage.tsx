import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import contextualLinkStyles from "../design-system/styles/ContextualLink.module.css";
import pageHeadingStyles from "../design-system/styles/PageHeading.module.css";
import styles from "./SafetyPrivacyPage.module.css";

export default function SafetyPrivacyPage() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash !== "#exercise-safety" && hash !== "#privacy") return;

    const heading = document.getElementById(hash.slice(1));
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [hash, key]);

  return (
    <article className={styles.page}>
      <h1 className={pageHeadingStyles.pageHeading}>Safety &amp; Privacy</h1>
      <section>
        <h2 id="exercise-safety" tabIndex={-1}>Exercise safety</h2>
        <p>
          Lift &amp; Live helps you plan a week of home workouts. Use your plan as a starting point.
          Choose exercises that fit your abilities, experience, and available equipment.
        </p>
        <p>
          Lift &amp; Live does not assess your health, injuries, or exercise technique. The plan is
          for general fitness and is not medical advice. If you’re new to exercise or returning
          after a break, start at a comfortable pace and build up gradually. If you have a health
          condition or injury, or you’re unsure what activity is right for you, ask a qualified
          healthcare professional for guidance.
        </p>
        <a
          href="https://www.cdc.gov/healthy-weight-growth/physical-activity/getting-started.html"
          className={`${contextualLinkStyles.link} ${styles.resourceLink}`}
        >
          CDC guidance on getting started with physical activity
        </a>
      </section>
      <section>
        <h2 id="privacy" tabIndex={-1}>Privacy</h2>
        <h3>What’s saved</h3>
        <p>
          When you save your profile, Lift &amp; Live stores your age range, exercise experience,
          workout days per week, minutes per session, and generated weekly plan in the browser
          you’re using. You don’t need an account. Your profile and plan don’t sync across browsers
          or devices.
        </p>
        <h3>How to clear your data</h3>
        <p>
          Selecting <strong>Reset</strong> on the Profile page clears your saved profile. To remove
          both your profile and your saved plan, clear the site data for Lift &amp; Live in your
          browser settings.
        </p>
      </section>
    </article>
  );
}
