// pages/Services.js
import React from "react";
import Header from "../components/Header";

function Services() {
  return (
    <>
      {/* Header Section */}
      <Header title="Services" background="/assets/images/hero_bg_1.jpg" />

      {/* Services Section */}
      <div className="section bg-light">
        <div className="container">
          <div className="row">
            {[
              {
                icon: "flaticon-house",
                title: "Quality Properties",
                text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
              },
              {
                icon: "flaticon-house-2",
                title: "Top Rated Agent",
                text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
              },
              {
                icon: "flaticon-building",
                title: "Property for Sale",
                text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
              },
              {
                icon: "flaticon-house-3",
                title: "House for Sale",
                text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
              },
              {
                icon: "flaticon-house-4",
                title: "Quality Properties",
                text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
              },
              {
                icon: "flaticon-building",
                title: "Top Rated Agent",
                text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
              },
              {
                icon: "flaticon-house",
                title: "Property for Sale",
                text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
              },
              {
                icon: "flaticon-house-1",
                title: "House for Sale",
                text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
              },
            ].map((service, i) => (
              <div
                className="col-6 col-lg-3"
                data-aos="fade-up"
                data-aos-delay={300 + i * 100}
                key={i}
              >
                <div className="box-feature mb-4">
                  <span className={`${service.icon} mb-4 d-block`}></span>
                  <h3 className="text-black mb-3 font-weight-bold">
                    {service.title}
                  </h3>
                  <p className="text-black-50">{service.text}</p>
                  <p>
                    <a href="#" className="learn-more">
                      Read more
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="section sec-testimonials">
        <div className="container">
          <div className="row mb-5 align-items-center">
            <div className="col-md-6">
              <h2 className="font-weight-bold heading text-primary mb-4 mb-md-0">
                Customer Says
              </h2>
            </div>
            <div className="col-md-6 text-md-end">
              <div id="testimonial-nav">
                <span className="prev" data-controls="prev">Prev</span>
                <span className="next" data-controls="next">Next</span>
              </div>
            </div>
          </div>

          <div className="testimonial-slider-wrap">
            <div className="testimonial-slider">
              {[1, 2, 3, 4].map((n) => (
                <div className="item" key={n}>
                  <div className="testimonial">
                    <img
                      src={`/assets/images/person_${n}-min.jpg`}
                      alt="Testimonial"
                      className="img-fluid rounded-circle w-25 mb-4"
                    />
                    <div className="rate">
                      {Array(5)
                        .fill()
                        .map((_, i) => (
                          <span key={i} className="icon-star text-warning"></span>
                        ))}
                    </div>
                    <h3 className="h5 text-primary mb-4">Customer {n}</h3>
                    <blockquote>
                      <p>
                        &ldquo;Far far away, behind the word mountains, far from
                        the countries Vokalia and Consonantia...&rdquo;
                      </p>
                    </blockquote>
                    <p className="text-black-50">Designer, Co-founder</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services;
