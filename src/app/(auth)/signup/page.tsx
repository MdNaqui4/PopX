"use client";

import { useRouter } from "next/navigation";
import MobileContainer from "@/components/MobileContainer";

export default function SignupPage() {
  const router = useRouter();

  return (
    <MobileContainer>
      <h1 className="signup-heading">Create your PopX account</h1>

      {/* Full Name */}
      <label className="signup-label signup-fullname-label">
        Full Name*
      </label>
      <input className="signup-input signup-fullname-input" />

      {/* Phone */}
      <label className="signup-label signup-phone-label">
        Phone number*
      </label>
      <input className="signup-input signup-phone-input" />

      {/* Email */}
      <label className="signup-label signup-email-label">
        Email address*
      </label>
      <input className="signup-input signup-email-input" />

      {/* Password */}
      <label className="signup-label signup-password-label">
        Password*
      </label>
      <input
        type="password"
        className="signup-input signup-password-input"
      />

      {/* Company */}
      <label className="signup-label signup-company-label">
        Company name
      </label>
      <input className="signup-input signup-company-input" />

      {/* Agency */}
      <p className="signup-agency-text">Are you an Agency?*</p>

      <div className="signup-radio-group">
        <label className="signup-radio">
          <input type="radio" name="agency" defaultChecked /> Yes
        </label>
        <label className="signup-radio">
          <input type="radio" name="agency" /> No
        </label>
      </div>

      <button
        className="signup-btn"
        onClick={() => router.push("/profile")}
      >
        Create Account
      </button>
    </MobileContainer>
  );
}
