import { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignUpForm";

const AuthPage = () => {
  const [mode, setMode] = useState("login");

  return (
    <div className="auth-page">
      <div className="auth-card">

        {mode === "login" ? (
          <LoginForm switchMode={() => setMode("signup")} />
        ) : (
          <SignupForm switchMode={() => setMode("login")} />
        )}
      </div>
    </div>
  );
};

export default AuthPage;
