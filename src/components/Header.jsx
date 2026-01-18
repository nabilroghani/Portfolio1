import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div>
      {/* Navbar */}
      <div className="flex justify-between items-center p-4 bg-red-700 text-white">
        <h1>
          <span>
            <NavLink to={"/"}>React Landing Page</NavLink>
          </span>
        </h1>
        <ul className="flex gap-6">
          <li>
            <NavLink to="/" className="hover:text-blue-500">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/feature" className="hover:text-blue-500">
              Features
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="hover:text-blue-500">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/gallery" className="hover:text-blue-500">
              Gallery
            </NavLink>
          </li>
          <li>
            <NavLink to="/team" className="hover:text-blue-500">
              Team
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="hover:text-blue-500">
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
