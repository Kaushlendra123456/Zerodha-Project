import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import { useUser } from "./UserContext";
import { logoutToFrontend } from "../auth";

const menuItems = [
  { label: "Dashboard", to: "/" },
  { label: "Orders", to: "/orders" },
  { label: "Holdings", to: "/holdings" },
  { label: "Positions", to: "/positions" },
  { label: "Funds", to: "/funds" },
  { label: "Apps", to: "/apps" },
];

const Menu = () => {
  const user = useUser();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const initials = (user?.name || "U")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsProfileDropdownOpen(false);
  };

  return (
    <div className="menu-container">
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src="/media/pandey-logo.jpg"
          alt="Pandey Stock Trading Platform"
          style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }}
        />
        <span style={{ marginLeft: "10px", fontSize: "0.85rem", fontWeight: 600, color: "#101a3d" }}>
          Pandey Trading
        </span>
      </div>

      <button
        type="button"
        className="menu-toggle"
        aria-label="Menu"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div className={isMenuOpen ? "menus open" : "menus"}>
        <ul>
          {menuItems.map((item) => {
            const selected = location.pathname === item.to;
            return (
              <li key={item.to}>
                <Link style={{ textDecoration: "none" }} to={item.to} onClick={closeMenus}>
                  <p className={selected ? "menu selected" : "menu"}>{item.label}</p>
                </Link>
              </li>
            );
          })}
        </ul>
        <hr />

        <div className="profile-wrapper">
          <div
            className="profile"
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
          >
            <div className="avatar">{initials}</div>
            <p className="username">{user?.name}</p>
          </div>

          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <div className="dd-info">
                <strong>{user?.name}</strong>
                <br />
                {user?.email}
              </div>
              <button onClick={logoutToFrontend}>Log out</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;