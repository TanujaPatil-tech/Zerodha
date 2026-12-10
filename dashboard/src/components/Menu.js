
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "https://zerodha-1-pqzv.onrender.com";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [username, setUsername] = useState("USERID");

  useEffect(() => {
    axios.get(`${API}/auth/`, {
      withCredentials: true
    })
    .then((res) => {
      if (res.data.status) {
        setUsername(res.data.user.username);
      } else {
        window.location.href =
          "https://zerodha-2-wnot.onrender.com/login";
      }
    })
    .catch(() => {
      window.location.href =
        "https://zerodha-2-wnot.onrender.com/login";
    });
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(`${API}/auth/logout`, {}, {
        withCredentials: true
      });

      window.location.href =
        "https://zerodha-2-wnot.onrender.com/login";
    } catch (error) {
      alert("Logout failed. Please try again.");
    }
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="/logo.png" alt="Logo" style={{ width: "50px" }} />

      <div className="menus">
        <ul>
          {[
            ["Dashboard", "/", 0],
            ["Orders", "/orders", 1],
            ["Holdings", "/holdings", 2],
            ["Positions", "/positions", 3],
            ["Funds", "/funds", 4],
            ["Apps", "/apps", 5]
          ].map(([name, path, index]) => (
            <li key={name}>
              <Link
                to={path}
                style={{ textDecoration: "none" }}
                onClick={() => setSelectedMenu(index)}
              >
                <p className={
                  selectedMenu === index
                    ? activeMenuClass
                    : menuClass
                }>
                  {name}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <hr />

        <div className="profile">
          <div className="avatar"></div>
          <p className="username">{username}</p>

          <button onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
