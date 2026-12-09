import React, { useState, useEffect } from "react";
import axios from "axios";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const checkUser = async () => {
    try {
      const { data } = await axios.get(
        "http://https://zerodha-1-pqzv.onrender.com/auth/",
        { withCredentials: true }
      );

      setIsLoggedIn(data.status);
    } catch (error) {
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkUser();

    window.addEventListener("authChanged", checkUser);

    return () => {
      window.removeEventListener("authChanged", checkUser);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://https://zerodha-1-pqzv.onrender.com/auth/logout",
        {},
        { withCredentials: true }
      );

      setIsLoggedIn(false);
      
      window.dispatchEvent(new Event("authChanged"));

      window.location.href = "/";
    } catch (error) {
      console.log("Logout failed", error);
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        <a className="navbar-brand" href="/">
          <img
            src="media/logo.svg"
            style={{ width: "25%" }}
            alt="Logo"
          />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <form className="d-flex" role="search">
            <ul className="navbar-nav mb-lg-0">

              {!isLoggedIn ? (
                <li className="nav-item">
                  <a className="nav-link active" href="/signup">
                    Signup
                  </a>
                </li>
              ) : (
                <li className="nav-item">
                  <button
                    className="nav-link active"
                    onClick={handleLogout}
                  >
                    Signout
                  </button>
                </li>
              )}

              <li className="nav-item">
                <a className="nav-link active" href="/about">About</a>
              </li>

              <li className="nav-item">
                <a className="nav-link active" href="/product">Product</a>
              </li>

              <li className="nav-item">
                <a className="nav-link active" href="/pricing">Pricing</a>
              </li>

              <li className="nav-item">
                <a className="nav-link active" href="/support">Support</a>
              </li>

              <li className="nav-item">
              <a
                className="nav-link active"
                href="https://zerodha-dashboard-l8hf.onrender.com"
               >
                Dashboard
                   </a>
               </li>

            </ul>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
