// components/Hero.jsx
import React, { useEffect } from "react";
import "./Hero.css";
import "tiny-slider/dist/tiny-slider.css";
import { tns } from "tiny-slider/src/tiny-slider";

function Hero() {
  useEffect(() => {
    const slider = tns({
      container: ".hero-slide",
      items: 1,
      slideBy: "page",
      autoplay: true,
      autoplayButtonOutput: false,
      nav: false,
      controls: false,
      mouseDrag: true,
    });

    return () => {
      slider.destroy(); // cleanup tránh bị double-init
    };
  }, []);

  return (
    <div className="hero">
      <div className="hero-slide">
        <div
          className="img overlay"
          style={{ backgroundImage: "url(/assets/images/hero_bg_3.jpg)" }}
        ></div>
        <div
          className="img overlay"
          style={{ backgroundImage: "url(/assets/images/hero_bg_2.jpg)" }}
        ></div>
        <div
          className="img overlay"
          style={{ backgroundImage: "url(/assets/images/hero_bg_1.jpg)" }}
        ></div>
      </div>
      <div className="container text-center">
        <h1 className="heading" data-aos="fade-up">
          Easiest way to find your dream home
        </h1>
        <form
          action="#"
          className="narrow-w form-search d-flex align-items-stretch mb-3"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <input
            type="text"
            className="form-control px-4"
            placeholder="Your ZIP code or City. e.g. New York"
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>
    </div>
  );
}

export default Hero;
