import React from "react";
import { NavLink } from "react-router-dom";

const Menu = () => {
  function handleProfileClick() {
    return;
  }

  return (
    <div className="menu-container">
      <img src="/Finora Green Fintech Logo.png" alt="Finora" className="logo" />
      <div className="menus">
        <ul className="m-2">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <p>Dashboard</p>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/orders"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <p>Orders</p>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/holdings"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <p>Holdings</p>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/positions"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <p>Positions</p>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/funds"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <p>Funds</p>
            </NavLink>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username ">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
