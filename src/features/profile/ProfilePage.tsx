import pageHeadingStyles from "../../design-system/styles/PageHeading.module.css";
import ProfileForm from "./ProfileForm";

export default function ProfilePage() {
  return (
    <div className="profilePageContainer">
      <div className="profileContent">
        <h2 className={pageHeadingStyles.pageHeading}>
          Welcome to <span className="profileHeadingName">Lift &amp; Live</span>
        </h2>
        <p className="profileIntro">
          Build a weekly home workout plan for adults 40+, with sessions that can include strength,
          cardio, mobility, and recovery. Set your experience level and schedule, then save your
          profile to see your plan.
        </p>
        <ProfileForm />
      </div>
    </div>
  );
}
