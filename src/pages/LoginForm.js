import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { themedSwal } from "../utils/SweetAlert";

const LoginForm = ({ switchMode }) => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginUser(form);

      login(res.access_token, res.user);
      themedSwal.fire({
        icon: "success",
        title: "Welcome back",
        text: "Login successful",
        timer: 1200,
        showConfirmButton: false,
      });

      setTimeout(() => {
        if (res.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/workspace");
        }
      }, 1200);
    } catch (err) {
      setError(
        err?.response?.data?.msg || "Login failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h2 className="auth-heading">Login</h2>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="switch-text">
        Don’t have an account?
        <span onClick={switchMode}> Sign up</span>
      </p>
    </>
  );
};

export default LoginForm;