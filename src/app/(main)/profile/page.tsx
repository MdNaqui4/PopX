import MobileContainer from "@/components/MobileContainer";

export default function ProfilePage() {
  return (
    <MobileContainer>
      {/* Header */}
      <h2 className="profile-title">Account Settings</h2>

      {/* Profile card */}
      <div className="profile-card">
        <div className="profile-avatar-wrapper">
          <img
            src="/images/Ellipse 114.png"
            alt="Profile"
            className="profile-avatar"
          />
          <img
            src="/images/Group 1585.svg"
            alt="Camera"
            className="profile-camera"
          />
        </div>

        <div className="profile-info">
          <p className="profile-name">Marry Doe</p>
          <p className="profile-email">marry@example.com</p>
        </div>
      </div>

      <div className="profile-divider" />

      <p className="profile-bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>
    </MobileContainer>
  );
}
