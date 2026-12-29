import ProfileForm from "./ProfileForm";

export default function ProfilePage() {
  return (
    <div className="profilePageContainer">
      <div className="profileContent">
        <h2 className="profileHeading">
          Welcome to <span className="profileHeadingName">Lift &amp; Live</span>
        </h2>
        <p className="profileIntro">Tell us a little about you to build a safe, effective weekly plan.</p>
        <ProfileForm />
      </div>
    </div>
  );
}
