import { Link } from "react-router-dom";
import contextualLinkStyles from "../../design-system/styles/ContextualLink.module.css";
import pageHeadingStyles from "../../design-system/styles/PageHeading.module.css";
import { loadProfile } from "../profile/profileStorage";
import { PlanHeader } from "./PlanHeader";
import { SESSION_TYPE_LABEL, INTENSITY_LABEL } from "./planLabels";
import "./PlanPage.css";
import { SessionCard } from "./SessionCard";
import { getOrCreateCurrentPlan } from "./planService";
import type { ProfileData } from "../profile/types";

export default function PlanPage() {
  const result = loadProfile();

  // Extract a typed profile (or null) up front
  const profile: ProfileData | null = result.kind === "readyProfile" ? result.profile : null;

  const storedPlan = profile ? getOrCreateCurrentPlan(profile).stored : null;

  if (result.kind === "missingProfile" || result.kind === "invalidProfile") {
    const isInvalid = result.kind === "invalidProfile";

    return (
      <header className="planHeader">
        <h2 className={pageHeadingStyles.pageHeading}>Your Plan</h2>
        <div className="planProfileNotice">
          <p className="planSummary">
            {isInvalid
              ? "We couldn’t use your saved profile. Review your details and save them again to see your plan."
              : "You haven't completed your profile yet."}
          </p>
          <Link to="/profile" className={contextualLinkStyles.link}>
            {isInvalid ? "Review profile" : "Go to profile"}
          </Link>
        </div>
      </header>
    );
  }

  // At this point we know profile is ready
  if (!profile || !storedPlan) {
    return <div>Loading plan...</div>;
  }

  const plan = storedPlan.plan;

  return (
    <div>
      <PlanHeader profile={profile} />

      <h3 className="weeklyPlanHeading">Weekly Plan</h3>
      <ul className="sessionsGrid">
        {plan.sessions.map((session, idx) => {
          const sessionTypeLabel = SESSION_TYPE_LABEL[session.sessionType];
          const intensityLabel = INTENSITY_LABEL[session.intensity];

          return (
            <SessionCard
              key={`${session.dayOfWeek}-${session.sessionType}-${idx}`}
              dayOfWeek={session.dayOfWeek}
              sessionType={session.sessionType}
              sessionTypeLabel={sessionTypeLabel}
              intensity={session.intensity}
              intensityLabel={intensityLabel}
              durationMinutes={session.durationMinutes}
              exercises={session.exercises}
            />
          );
        })}
      </ul>
    </div>
  );
}
