import React, { useState, useEffect } from "react";
import axios from "axios";

function Hero() {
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

  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img
          src="media/homeHero.png"
          alt="Hero Image"
          className="mb-5"
        />

        <h1 className="mt-5">Invest in everything</h1>

        <p>
          Online platform to invest in stocks, derivatives, mutual funds and more
        </p>

        {!isLoggedIn && (
          <button
            className="p-2 btn btn-primary fs-5 mb-5"
            style={{ width: "20%", margin: "0 auto" }}
            onClick={() => window.location.href = "/signup"}
          >
            Signup Now
          </button>
        )}
      </div>
    </div>
  );
}

export default Hero;
