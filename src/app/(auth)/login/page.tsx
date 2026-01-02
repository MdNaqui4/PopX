"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MobileContainer from "@/components/MobileContainer";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid = email.trim() !== "" && password.trim() !== "";

  const handleLogin = () => {
    if (isFormValid) {
      router.push("/profile");
    }
  };

  return (
    <MobileContainer>
      <h1 className="login-heading">Signin to your PopX account</h1>

      <p className="login-desc">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      {/* Email */}
      <label className="login-label login-email-label">Email Address</label>
      <input
        className="login-input login-email-input"
        placeholder="Enter email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Password */}
      <label className="login-label login-password-label">Password</label>
      <input
        type="password"
        className="login-input login-password-input"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className={`login-btn ${
          isFormValid ? "login-btn-active" : "login-btn-disabled"
        }`}
        disabled={!isFormValid}
        onClick={handleLogin}
      >
        Login
      </button>
    </MobileContainer>
  );
}
