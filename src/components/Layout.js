// components/Layout.js
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import NavBar from "./NavBar";
import Footer from "./Footer";

function Layout() {
  // Loader
  useEffect(() => {
    const hide = () => {
      const overlay = document.getElementById("overlayer");
      const loader = document.querySelector(".loader");
      if (overlay) overlay.style.display = "none";
      if (loader) loader.style.display = "none";
    };
    hide();
    const t = setTimeout(hide, 800);
    return () => clearTimeout(t);
  }, []);

  // AOS + Tiny Slider
  useEffect(() => {
    const initAOS = () => {
      if (window.AOS && typeof window.AOS.init === "function") {
        window.AOS.init({ duration: 800, easing: "slide", once: true });
      }
    };

    setTimeout(initAOS, 0);
  }, []);

  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />

      
      <div id="overlayer"></div>
      <div className="loader">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    </>
  );
}

export default Layout;
