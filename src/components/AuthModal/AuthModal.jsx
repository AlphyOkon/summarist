
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  registerUser,
  loginUser,
  guestLogin,
  resetPassword,
} from "../../firebase/auth";

import { saveUserProfile } from "../../firebase/firestore";

import "./AuthModal.css";

function AuthModal({ isOpen, onClose, onGuestLogin }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const isLogin = activeTab === "login";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      let user;

      if (isLogin) {
        user = await loginUser(email, password);
      } else {
        user = await registerUser(name, email, password);
      }

          await saveUserProfile(user);

      onClose();
      navigate("/for-you");
    } catch (error) {
      console.error("Authentication error:", error);

      const errorMessages = {
        "auth/email-already-in-use":
          "This email is already registered.",
        "auth/invalid-email":
          "Please enter a valid email address.",
        "auth/invalid-credential":
          "Incorrect email or password.",
        "auth/weak-password":
          "Your password must be at least 6 characters.",
        "auth/network-request-failed":
          "Network error. Please check your internet connection.",
      };

      if (error.code === "permission-denied") {
        setError("Unable to save your profile. Please check your connection and try again.");
      } else {
        setError(
          errorMessages[error.code] ||
          "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setError("");

    try {
      setLoading(true);
      const user = await guestLogin();

      await saveUserProfile(user);

      onGuestLogin?.();
      onClose();
    } catch (error) {
      console.error("Guest login error:", error);
      setError("Guest login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    setError("");

    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    try {
      setLoading(true);
      await resetPassword(email);
      setError("Password reset email sent. Check your inbox.");
    } catch (error) {
      console.error("Password reset error:", error);

      setError(
        error.code === "auth/user-not-found"
          ? "No account found with this email."
          : "Unable to send reset email. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div
        className="auth-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="auth-close"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>

        <div className="auth-header">
          <h2>Welcome to Summarist</h2>
          <p>
            {isLogin
              ? "Log in to continue your learning journey."
              : "Create an account and start learning today."}
          </p>
        </div>

        <div className="auth-tabs">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => {
              setActiveTab("login");
              setError("");
            }}
          >
            Login
          </button>

          <button
            className={!isLogin ? "active" : ""}
            onClick={() => {
              setActiveTab("register");
              setError("");
            }}
          >
            Register
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="auth-input-group">
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="auth-input-group">
            <label htmlFor="auth-email">Email Address</label>
            <input
              id="auth-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-input-group">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {!isLogin && (
            <div className="auth-input-group">
              <label htmlFor="auth-confirm-password">
                Confirm Password
              </label>
              <input
                id="auth-confirm-password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
          )}

          {isLogin && (
            <button
              type="button"
              className="auth-forgot"
              onClick={handlePasswordReset}
              disabled={loading}
            >
              Forgot Password?
            </button>
          )}

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
              ? "Log In"
              : "Create Account"}
          </button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button
          className="auth-guest"
          onClick={handleGuestLogin}
          disabled={loading}
        >
          {loading ? "Please wait..." : "Continue as Guest"}
        </button>

        <p className="auth-footer">
          {isLogin
            ? "Don't have an account? "
            : "Already have an account? "}

          <button
            onClick={() => {
              setActiveTab(isLogin ? "register" : "login");
              setError("");
            }}
          >
            {isLogin ? "Register" : "Log in"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;