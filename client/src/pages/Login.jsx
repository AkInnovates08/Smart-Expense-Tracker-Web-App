import { useState } from "react";
import API from "../services/api";
import Register from "./Register";

function Login({ setIsLoggedIn }) {
  const [showRegister, setShowRegister] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response =
        await API.post(
          "/auth/login",
          {
            email,
            password,
          }
        );

      sessionStorage.setItem(
        "user",
        JSON.stringify(
          response.data.user
        )
      );

      setIsLoggedIn(true);

    } catch (error) {
      alert(
        "Invalid Credentials"
      );
    }
  };

  if (showRegister) {
    return (
      <Register
        goToLogin={() =>
          setShowRegister(false)
        }
      />
    );
  }

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>

        <h1 style={titleStyle}>
          Smart Expense Tracker
        </h1>

        <p style={subtitleStyle}>
          Welcome Back
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <button
            type="submit"
            style={loginBtn}
          >
            Login
          </button>

        </form>

        <p
          style={{
            marginTop: "20px",
          }}
        >
          New User?
        </p>

        <button
          onClick={() =>
            setShowRegister(true)
          }
          style={registerBtn}
        >
          Create Account
        </button>

      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background:
    "linear-gradient(135deg,#2563EB,#10B981)",
};

const cardStyle = {
  width: "420px",
  background:
    "rgba(255,255,255,0.95)",
  padding: "40px",
  borderRadius: "20px",
  boxShadow:
    "0 15px 40px rgba(0,0,0,0.15)",
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "10px",
};

const subtitleStyle = {
  textAlign: "center",
  marginBottom: "30px",
  color: "#6B7280",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #D1D5DB",
  boxSizing: "border-box",
};

const loginBtn = {
  width: "100%",
  padding: "14px",
  background: "#2563EB",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontWeight: "600",
  cursor: "pointer",
};

const registerBtn = {
  width: "100%",
  padding: "14px",
  background: "#10B981",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontWeight: "600",
  cursor: "pointer",
};

export default Login;