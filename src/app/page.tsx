import MobileContainer from "@/components/MobileContainer";
import Link from "next/link";

export default function LandingPage() {
  return (
    <MobileContainer>
      <h1 className="landing-title">Welcome to PopX</h1>

      <p className="landing-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <Link href="/signup">
        <button className="landing-primary-btn">Create Account</button>
      </Link>

      <Link href="/login">
        <button className="landing-secondary-btn">
          Already Registered? Login
        </button>
      </Link>
    </MobileContainer>
  );
}
