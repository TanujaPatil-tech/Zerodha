
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "./signup.css";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [inputValue, setInputValue] = useState({
    username: "",
    email: "",
    password: "",
  });

  const { username, email, password } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      toast.error("Please fill all the fields");
      return;
    }

    try {
      const { data } = await axios.post(
        "http://https://zerodha-1-pqzv.onrender.com/auth/signup",
        {
          username,
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      if (data.success) {
        toast.success(data.message || "Signup successful!");
         
         window.dispatchEvent(new Event("authChanged"));

        setInputValue({
          username: "",
          email: "",
          password: "",
        });

        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else {
        toast.error(data.message || "Signup failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Signup failed. Check backend server."
      );
    }
  };

  return (
    <div className="form_container">
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Name</label>
          <input
            type="text"
            id="username"
            name="username"
            value={username}
            placeholder="Enter your name"
            onChange={handleOnChange}
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            placeholder="Enter your email"
            onChange={handleOnChange}
          />
        </div>

          <div className="password-container">
  <label htmlFor="password">Password</label>

  <div className="password-input">
    <input
      type={showPassword ? "text" : "password"}
      id="password"
      name="password"
      value={password}
      placeholder="Enter your password"
      onChange={handleOnChange}
    />

    <button
      type="button"
      className="eye-button"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? "🙈" : "👁️"}
    </button>
  </div>
</div>

        <button type="submit">Sign Up</button>

        <span>
          Already have an account? <Link to="/login">Login</Link>
        </span>
      </form>

      <ToastContainer />
    </div>
  );
};

export default Signup;
