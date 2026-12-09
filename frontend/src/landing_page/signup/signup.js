import React from "react";

function Signup() {
  return (
    <div className="container mt-5 text-center">
      <h1>Open a Zerodha Account</h1>
      <p>Start investing with Zerodha.</p>

      <input
        type="text"
        className="form-control w-50 mx-auto mt-3"
        placeholder="Enter your mobile number"
      />

      <button className="btn btn-primary mt-3">
        Sign Up
      </button>
    </div>
  );
}

export default Signup;