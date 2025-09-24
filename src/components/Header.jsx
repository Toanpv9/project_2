// components/Header.jsx
import React from "react";
import "./Header.css";

function Header({ title, background }) {
  return (
    <div
      className="site-header d-flex align-items-center justify-content-center"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "300px",
      }}
    >
      <div className="container text-center text-white">
        <h1 className="header-title">{title}</h1>
      </div>
    </div>
  );
}

export default Header;
