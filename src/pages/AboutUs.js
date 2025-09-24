import React, { useEffect } from 'react';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-4" data-aos="fade-up">About Homespot</h1>
            <p className="text-black-50 mb-0" data-aos="fade-up" data-aos-delay="100">
              Your trusted partner in finding the perfect home and making smart real estate decisions
            </p>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="col-lg-6 mb-4">
            <div className="img-about">
              <img src="/assets/images/hero_bg_1.jpg" alt="About Us" className="img-fluid rounded" style={{ height: '400px', objectFit: 'cover', width: '100%' }} />
            </div>
          </div>
          <div className="col-lg-6 d-flex align-items-center">
            <div>
              <h2 className="text-primary mb-4">Our Story</h2>
              <p className="mb-4">
                Founded with a simple mission: to make real estate accessible, transparent, and stress-free for everyone. 
                We believe that finding your dream home shouldn't be complicated or overwhelming.
              </p>
              <p className="mb-4">
                Whether you're a first-time buyer, seasoned investor, or looking to sell your property, 
                we're here to guide you through every step of the journey with expertise and care.
              </p>
              <div className="row">
                <div className="col-6">
                  <div className="text-center">
                    <h4 className="text-primary mb-1">500+</h4>
                    <small className="text-muted">Happy Families</small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="text-center">
                    <h4 className="text-success mb-1">50+</h4>
                    <small className="text-muted">Expert Agents</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="300">
          <div className="col-12 text-center mb-5">
            <h2 className="text-primary mb-4">What We Do</h2>
            <p className="text-black-50 col-lg-8 mx-auto">
              We connect buyers, sellers, and agents in one seamless platform, making real estate transactions smoother and more transparent.
            </p>
          </div>
          
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="text-center p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', height: '100%' }}>
              <div className="mb-3">
                <span className="icon-home2" style={{ fontSize: '3rem', color: '#007bff' }}></span>
              </div>
              <h4 className="mb-3">Buy Properties</h4>
              <p className="text-muted mb-0">
                Browse thousands of verified listings with detailed photos, descriptions, and neighborhood information to find your perfect home.
              </p>
            </div>
          </div>
          
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="text-center p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', height: '100%' }}>
              <div className="mb-3">
                <span className="icon-building" style={{ fontSize: '3rem', color: '#28a745' }}></span>
              </div>
              <h4 className="mb-3">Sell Properties</h4>
              <p className="text-muted mb-0">
                List your property with professional photos and reach thousands of potential buyers through our platform and network.
              </p>
            </div>
          </div>
          
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="text-center p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', height: '100%' }}>
              <div className="mb-3">
                <span className="icon-person" style={{ fontSize: '3rem', color: '#ffc107' }}></span>
              </div>
              <h4 className="mb-3">Expert Guidance</h4>
              <p className="text-muted mb-0">
                Connect with experienced real estate agents who know the local market and can guide you through the entire process.
              </p>
            </div>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="400">
          <div className="col-lg-6 d-flex align-items-center">
            <div>
              <h2 className="text-primary mb-4">Why Choose Homespot?</h2>
              <div className="d-flex mb-3">
                <div className="me-3">
                  <span className="icon-check" style={{ color: '#28a745', fontSize: '1.5rem' }}></span>
                </div>
                <div>
                  <h5 className="mb-2">Verified Listings</h5>
                  <p className="text-muted mb-0">All properties are verified for accuracy and legitimacy</p>
                </div>
              </div>
              <div className="d-flex mb-3">
                <div className="me-3">
                  <span className="icon-check" style={{ color: '#28a745', fontSize: '1.5rem' }}></span>
                </div>
                <div>
                  <h5 className="mb-2">Transparent Process</h5>
                  <p className="text-muted mb-0">No hidden fees or surprise costs - everything is upfront</p>
                </div>
              </div>
              <div className="d-flex mb-3">
                <div className="me-3">
                  <span className="icon-check" style={{ color: '#28a745', fontSize: '1.5rem' }}></span>
                </div>
                <div>
                  <h5 className="mb-2">24/7 Support</h5>
                  <p className="text-muted mb-0">Our team is here to help you whenever you need assistance</p>
                </div>
              </div>
              <div className="d-flex mb-3">
                <div className="me-3">
                  <span className="icon-check" style={{ color: '#28a745', fontSize: '1.5rem' }}></span>
                </div>
                <div>
                  <h5 className="mb-2">Local Expertise</h5>
                  <p className="text-muted mb-0">Our agents know the neighborhoods and can provide valuable insights</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 mb-4">
            <div className="img-about">
              <img src="/assets/images/hero_bg_2.jpg" alt="Why Choose Us" className="img-fluid rounded" style={{ height: '400px', objectFit: 'cover', width: '100%' }} />
            </div>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="500">
          <div className="col-12 text-center mb-5">
            <h2 className="text-primary mb-4">Meet the Team</h2>
            <p className="text-black-50 col-lg-6 mx-auto">
              Our diverse team of real estate professionals is dedicated to making your property dreams come true.
            </p>
          </div>
          
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="text-center">
              <img src="/assets/images/person_1-min.jpg" alt="Sarah Johnson" className="img-fluid rounded-circle mb-3" style={{ width: '120px', height: '120px', objectFit: 'cover' }} />
              <h4 className="text-primary">Sarah Johnson</h4>
              <p className="text-muted mb-2">Founder & CEO</p>
              <p className="text-black-50" style={{ fontSize: '0.9rem' }}>
                10+ years in real estate, passionate about helping families find their perfect homes.
              </p>
            </div>
          </div>
          
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="text-center">
              <img src="/assets/images/person_2-min.jpg" alt="Michael Chen" className="img-fluid rounded-circle mb-3" style={{ width: '120px', height: '120px', objectFit: 'cover' }} />
              <h4 className="text-primary">Michael Chen</h4>
              <p className="text-muted mb-2">Head of Operations</p>
              <p className="text-black-50" style={{ fontSize: '0.9rem' }}>
                Ensures smooth transactions and exceptional customer service for all our clients.
              </p>
            </div>
          </div>
          
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="text-center">
              <img src="/assets/images/person_3-min.jpg" alt="Emily Rodriguez" className="img-fluid rounded-circle mb-3" style={{ width: '120px', height: '120px', objectFit: 'cover' }} />
              <h4 className="text-primary">Emily Rodriguez</h4>
              <p className="text-muted mb-2">Lead Agent</p>
              <p className="text-black-50" style={{ fontSize: '0.9rem' }}>
                Local market expert with a track record of successful sales and happy clients.
              </p>
            </div>
          </div>
        </div>

        <div className="row" data-aos="fade-up" data-aos-delay="600">
          <div className="col-12 text-center">
            <div style={{ backgroundColor: '#f8f9fa', padding: '3rem 2rem', borderRadius: '15px' }}>
              <h2 className="text-primary mb-4">Ready to Get Started?</h2>
              <p className="text-black-50 mb-4 col-lg-6 mx-auto">
                Whether you're buying, selling, or just exploring, we're here to help you every step of the way.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a href="/buy-property" className="btn btn-primary py-2 px-4">
                  Browse Properties
                </a>
                <a href="/agents" className="btn btn-outline-primary py-2 px-4">
                  Meet Our Agents
                </a>
                <a href="#" className="btn btn-outline-secondary py-2 px-4">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;