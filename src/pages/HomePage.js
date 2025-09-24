function HomePage() {
  return (
    <>
      
      <div className="hero">
        <div className="hero-slide">
          <div
            className="img overlay"
            style={{ backgroundImage: "url('/assets/images/hero_bg_3.jpg')" }}
          ></div>
          <div
            className="img overlay"
            style={{ backgroundImage: "url('/assets/images/hero_bg_2.jpg')" }}
          ></div>
          <div
            className="img overlay"
            style={{ backgroundImage: "url('/assets/images/hero_bg_1.jpg')" }}
          ></div>
        </div>

        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-9 text-center">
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
        </div>
      </div>

      
      <div className="section">
        <div className="container">
          <div className="row mb-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="font-weight-bold text-primary heading">
                Popular Properties
              </h2>
            </div>
            <div className="col-lg-6 text-lg-end">
              <p>
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary text-white py-3 px-4"
                >
                  View all properties
                </a>
              </p>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="property-slider-wrap">
                <div className="property-slider">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 1].map((n, idx) => (
                    <div className="property-item" key={idx}>
                      <a href="/property-single.html" className="img">
                        <img
                          src={`/assets/images/img_${n}.jpg`}
                          alt="Image"
                          className="img-fluid"
                        />
                      </a>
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
                          <a
                            href="/property-single.html"
                            className="btn btn-primary py-2 px-3"
                          >
                            See details
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  id="property-nav"
                  className="controls"
                  tabIndex={0}
                  aria-label="Carousel Navigation"
                >
                  <span
                    className="prev"
                    data-controls="prev"
                    aria-controls="property"
                    tabIndex={-1}
                  >
                    Prev
                  </span>
                  <span
                    className="next"
                    data-controls="next"
                    aria-controls="property"
                    tabIndex={-1}
                  >
                    Next
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
    </>
  );
}

export default HomePage;
