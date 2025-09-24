import React, { useEffect, useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thanks for reaching out! We\'ll get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-4" data-aos="fade-up">Get in Touch</h1>
            <p className="text-black-50 mb-0" data-aos="fade-up" data-aos-delay="100">
              Have questions? Need help with buying or selling? We're here to help you every step of the way!
            </p>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="col-lg-8 mb-4">
            <div style={{ backgroundColor: '#f8f9fa', padding: '2rem', borderRadius: '15px' }}>
              <h2 className="text-primary mb-4">Send Us a Message</h2>
              <div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label d-block mb-2" style={{ fontWeight: '500' }}>Your Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      style={{ borderRadius: '8px', padding: '12px', border: '1px solid #ddd' }}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label d-block mb-2" style={{ fontWeight: '500' }}>Email Address</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      style={{ borderRadius: '8px', padding: '12px', border: '1px solid #ddd' }}
                    />
                  </div>
                </div>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label d-block mb-2" style={{ fontWeight: '500' }}>Phone Number</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(555) 123-4567"
                      style={{ borderRadius: '8px', padding: '12px', border: '1px solid #ddd' }}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label d-block mb-2" style={{ fontWeight: '500' }}>What's this about?</label>
                    <select 
                      className="form-control" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      style={{ borderRadius: '8px', padding: '12px', border: '1px solid #ddd' }}
                    >
                      <option value="">Choose a topic...</option>
                      <option value="buying">I want to buy a property</option>
                      <option value="selling">I want to sell my property</option>
                      <option value="agent">Connect me with an agent</option>
                      <option value="general">General question</option>
                      <option value="support">Need help with the website</option>
                    </select>
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="form-label d-block mb-2" style={{ fontWeight: '500' }}>Your Message</label>
                  <textarea 
                    className="form-control" 
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us more about what you need help with..."
                    style={{ borderRadius: '8px', padding: '12px', border: '1px solid #ddd', resize: 'vertical' }}
                  ></textarea>
                </div>
                
                <button 
                  onClick={handleSubmit}
                  className="btn btn-primary btn-lg px-5"
                  style={{ borderRadius: '8px' }}
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
          
          <div className="col-lg-4">
            <div className="mb-4">
              <h3 className="text-primary mb-4">Contact Info</h3>
              
              <div className="d-flex mb-4">
                <div className="me-3">
                  <span className="icon-phone" style={{ fontSize: '1.5rem', color: '#007bff' }}></span>
                </div>
                <div>
                  <h5 className="mb-1">Call Us</h5>
                  <p className="text-muted mb-0">(555) 123-4567</p>
                  <small className="text-black-50">Mon-Fri 9AM-6PM</small>
                </div>
              </div>
              
              <div className="d-flex mb-4">
                <div className="me-3">
                  <span className="icon-envelope" style={{ fontSize: '1.5rem', color: '#28a745' }}></span>
                </div>
                <div>
                  <h5 className="mb-1">Email Us</h5>
                  <p className="text-muted mb-0">hello@homespot.com</p>
                  <small className="text-black-50">We reply within 24 hours</small>
                </div>
              </div>
              
              <div className="d-flex mb-4">
                <div className="me-3">
                  <span className="icon-location-pin" style={{ fontSize: '1.5rem', color: '#ffc107' }}></span>
                </div>
                <div>
                  <h5 className="mb-1">Visit Us</h5>
                  <p className="text-muted mb-0">123 Main Street<br />Downtown, City 12345</p>
                  <small className="text-black-50">By appointment only</small>
                </div>
              </div>
            </div>
            
            <div style={{ backgroundColor: '#f8f9fa', padding: '1.5rem', borderRadius: '10px' }}>
              <h4 className="text-primary mb-3">Quick Response</h4>
              <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                Need immediate help? Our team typically responds to messages within 2-4 hours during business hours.
              </p>
              <div className="d-flex justify-content-between text-center">
                <div>
                  <h6 className="text-success mb-1">2-4 hrs</h6>
                  <small className="text-muted">Response Time</small>
                </div>
                <div>
                  <h6 className="text-primary mb-1">24/7</h6>
                  <small className="text-muted">Online Support</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="300">
          <div className="col-12 text-center mb-5">
            <h2 className="text-primary mb-4">Common Questions</h2>
            <p className="text-black-50 col-lg-8 mx-auto">
              Before reaching out, check if we've already answered your question below!
            </p>
          </div>
          
          <div className="col-lg-6 mb-4">
            <div className="p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', height: '100%' }}>
              <h5 className="text-primary mb-3">How do I list my property?</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                It's super easy! Just click "Sell Property" in the menu, fill out the form with your property details, 
                and we'll help you get it listed within 24 hours.
              </p>
            </div>
          </div>
          
          <div className="col-lg-6 mb-4">
            <div className="p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', height: '100%' }}>
              <h5 className="text-primary mb-3">Are there any hidden fees?</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                Nope! We believe in transparency. All costs are clearly explained upfront, 
                and we never surprise you with hidden charges.
              </p>
            </div>
          </div>
          
          <div className="col-lg-6 mb-4">
            <div className="p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', height: '100%' }}>
              <h5 className="text-primary mb-3">Can I schedule property viewings?</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                Absolutely! Each property listing has a "Schedule Viewing" button. 
                You can book appointments directly with the agent or owner.
              </p>
            </div>
          </div>
          
          <div className="col-lg-6 mb-4">
            <div className="p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', height: '100%' }}>
              <h5 className="text-primary mb-3">Do you work with agents?</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                Yes! We have a network of trusted local agents. We can connect you with 
                the right agent based on your needs and location.
              </p>
            </div>
          </div>
        </div>

        {/* Social & Alternative Contact */}
        <div className="row" data-aos="fade-up" data-aos-delay="400">
          <div className="col-12 text-center">
            <div style={{ backgroundColor: '#f8f9fa', padding: '3rem 2rem', borderRadius: '15px' }}>
              <h2 className="text-primary mb-4">Other Ways to Reach Us</h2>
              <p className="text-black-50 mb-4 col-lg-6 mx-auto">
                Not into forms? No problem! Reach out to us however you prefer.
              </p>
              <div className="d-flex justify-content-center gap-4 flex-wrap mb-4">
                <a href="#" className="text-decoration-none">
                  <div className="d-flex align-items-center p-3" style={{ backgroundColor: 'white', borderRadius: '10px', minWidth: '160px' }}>
                    <span className="icon-facebook" style={{ fontSize: '1.5rem', color: '#1877f2', marginRight: '10px' }}></span>
                    <span className="text-dark">Facebook</span>
                  </div>
                </a>
                <a href="#" className="text-decoration-none">
                  <div className="d-flex align-items-center p-3" style={{ backgroundColor: 'white', borderRadius: '10px', minWidth: '160px' }}>
                    <span className="icon-instagram" style={{ fontSize: '1.5rem', color: '#e4405f', marginRight: '10px' }}></span>
                    <span className="text-dark">Instagram</span>
                  </div>
                </a>
                <a href="#" className="text-decoration-none">
                  <div className="d-flex align-items-center p-3" style={{ backgroundColor: 'white', borderRadius: '10px', minWidth: '160px' }}>
                    <span className="icon-whatsapp" style={{ fontSize: '1.5rem', color: '#25d366', marginRight: '10px' }}></span>
                    <span className="text-dark">WhatsApp</span>
                  </div>
                </a>
              </div>
              <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                Follow us for property tips, market updates, and behind-the-scenes content!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;