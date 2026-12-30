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
          Lift &amp; Live helps adults 40+ create a weekly workout plan for home. Tell us your
          experience level and how much time you have, then save your profile to see your plan.
        </p>
        <ProfileForm />
      </div>
    </div>
  );
}
