import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { loginSuccess } from "../reducers/authSlice";
import { signupUser } from "../api/signup";
import "../styles/Login.css";

function Signup() {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    displayName: "",
    bio: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { mutate, isLoading, error } = useMutation({
    mutationFn: signupUser,
    onSuccess: (data) => {
      dispatch(loginSuccess(data));
      navigate("/");
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate({
      email: formData.email,
      username: formData.username,
      password: formData.password,

      // optional / default fields
      displayName: formData.displayName || formData.username,
      bio: formData.bio || "",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.username}`,
      theme: "light",
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2 className="login-title">Signup</h2>

        {error && (
          <p className="error-text">
            {error?.response?.data?.message || error.message || "Signup failed"}
          </p>
        )}

        <input
          className="login-input"
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          className="login-input"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          className="login-input"
          name="displayName"
          placeholder="Display Name (optional)"
          value={formData.displayName}
          onChange={handleChange}
        />

        <textarea
          className="login-input"
          name="bio"
          placeholder="Short bio (optional)"
          value={formData.bio}
          onChange={handleChange}
          rows={3}
        />

        <input
          className="login-input"
          name="password"
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button className="login-btn" type="submit" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Signup"}
        </button>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
