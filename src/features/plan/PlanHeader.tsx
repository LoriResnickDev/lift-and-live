import type { ProfileData } from "../profile/types";
import { PlanSummary } from "./PlanSummary";
import "./PlanPage.css";
import { Link } from "react-router-dom";

type PlanHeaderProps = {
  profile: ProfileData;
};

export function PlanHeader({ profile }: PlanHeaderProps) {
  return (
    <header className="planHeader">
      <h2>Your Plan</h2>
      <div className="planSummaryRow">
        <PlanSummary profile={profile} />
        <Link to="/profile" className="planEditProfileLink">
          Edit profile
        </Link>
      </div>
    </header>
  );
}
