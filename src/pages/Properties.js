import React, { useEffect } from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { tns } from "tiny-slider/src/tiny-slider";
import "tiny-slider/dist/tiny-slider.css";

function Properties() {
  useEffect(() => {
    const slider = tns({
      container: ".property-slider",
      items: 3,
      slideBy: 1,
      autoplay: true,
      controlsContainer: "#property-nav",
      autoplayButtonOutput: false,
      nav: false,
      gutter: 30,
      responsive: {
        0: { items: 1 },
        700: { items: 2 },
        900: { items: 3 },
      },
    });
    return () => slider.destroy();
  }, []);

  return (
    <>
      {/* Header Section */}
      <Header title="Properties" background="/assets/images/hero_bg_1.jpg" />

      {/* Featured Properties */}
      <div className="section">
        <div className="container">
          <div className="row mb-5 align-items-center">
            <div className="col-lg-6 text-center mx-auto">
              <h2 className="font-weight-bold text-primary heading">
                Featured Properties
              </h2>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="property-slider-wrap">
                <div className="property-slider">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div className="property-item" key={i}>
                      <Link to="/property/1" className="img">
                        <img
                          src={`/assets/images/img_${i}.jpg`}
                          alt={`Property ${i}`}
                          className="img-fluid"
                        />
                      </Link>
                      <div className="property-content">
                        <div className="price mb-2">
                          <span>$1,291,000</span>
                        </div>
                        <div>
                          <span className="d-block mb-2 text-black-50">
                            5232 California Fake, Ave. 21BC
                          </span>
                          <span className="city d-block mb-3">
                            California, USA
                          </span>
                          <div className="specs d-flex mb-4">
                            <span className="d-block d-flex align-items-center me-3">
                              <span className="icon-bed me-2"></span>
                              <span className="caption">2 beds</span>
                            </span>
                            <span className="d-block d-flex align-items-center">
                              <span className="icon-bath me-2"></span>
                              <span className="caption">2 baths</span>
                            </span>
                          </div>
                          <Link
                            to="/property/1"
                            className="btn btn-primary py-2 px-3"
                          >
                            See details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div id="property-nav" className="controls">
                  <span className="prev" data-controls="prev">Prev</span>
                  <span className="next" data-controls="next">Next</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="section section-properties">
        <div className="container">
          <div className="row">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="col-xs-12 col-sm-6 col-md-6 col-lg-4 mb-4"
              >
                <div className="property-item mb-30">
                  <Link to="/property/1" className="img">
                    <img
                      src={`/assets/images/img_${i}.jpg`}
                      alt={`Property ${i}`}
                      className="img-fluid"
                    />
                  </Link>
                  <div className="property-content">
                    <div className="price mb-2">
                      <span>$1,291,000</span>
                    </div>
                    <div>
                      <span className="d-block mb-2 text-black-50">
                        5232 California Fake, Ave. 21BC
                      </span>
                      <span className="city d-block mb-3">California, USA</span>
                      <div className="specs d-flex mb-4">
                        <span className="d-block d-flex align-items-center me-3">
                          <span className="icon-bed me-2"></span>
                          <span className="caption">2 beds</span>
                        </span>
                        <span className="d-block d-flex align-items-center">
                          <span className="icon-bath me-2"></span>
                          <span className="caption">2 baths</span>
                        </span>
                      </div>
                      <Link
                        to="/property/1"
                        className="btn btn-primary py-2 px-3"
                      >
                        See details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="row align-items-center py-5">
            <div className="col-lg-3">Pagination (1 of 10)</div>
            <div className="col-lg-6 text-center">
              <div className="custom-pagination">
                <a href="#">1</a>
                <a href="#" className="active">2</a>
                <a href="#">3</a>
                <a href="#">4</a>
                <a href="#">5</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Properties;
