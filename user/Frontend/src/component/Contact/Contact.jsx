import React, { useState, useEffect } from 'react';
import './Contact.css';
import Footer from '../Footer/Footer';
import { getcontact, postcontact } from '../../services/tourandtravelsservices';

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await postcontact(formData);
      setStatus('Data is sent successfully');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus('Data is not sent successfully. Error occurred.');
    }
  };

  return (
    <div>
      <br />
      {/* contact page start */}
      <div className="container-xxl">
        <div className="container">
          <div className="styled-title">
            <h2>Contact</h2>
            <p className="subtitle">
              Get in Touch to Begin Your Incredible Journey
            </p>
            <div className="custom-underline"></div>
          </div>
          <br />
          <div className="row g-4">
            <div
              className="col-lg-4 col-md-6 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <h5>Get In Touch</h5>
              <div className="d-flex align-items-center mb-4">
                <div
                  className="d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: 50, height: 50, backgroundColor: '#2d4f83' }}
                >
                  <i className="fa fa-map-marker-alt text-white" />
                </div>
                <div className="ms-3">
                  <h5 style={{ color: '#2d4f83' }}>Office</h5>
                  <p className="mb-0">
                    12, Parmanand Plaza 2nd floor, near fire station, thol rod,
                    kadi, Gujarat
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-center mb-4">
                <div
                  className="d-flex align-items-center justify-content-center flex-shrink-0 "
                  style={{ width: 50, height: 50, backgroundColor: '#2d4f83' }}
                >
                  <i className="fa fa-phone text-white" />
                </div>
                <div className="ms-3">
                  <h5 style={{ color: '#2d4f83' }}>Mobile</h5>
                  <p className="mb-0">+919998223672</p>
                  <p className="mb-0">+919998425829</p>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <div
                  className="d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: 50, height: 50, backgroundColor: '#2d4f83' }}
                >
                  <i className="fa fa-envelope-open text-white" />
                </div>
                <div className="ms-3">
                  <h5 style={{ color: '#2d4f83' }}>Email</h5>
                  <p className="mb-0">Sales@umiyatourandtravels.in</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-4 col-md-6 wow fadeInUp"
              data-wow-delay="0.3s"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4040.620740181481!2d72.33322763219286!3d23.292849367000677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2308fb6a0e23%3A0x2ea0902bc775a929!2sUMIYA%20TOUR%20AND%20TRAVELS!5e0!3m2!1sen!2sin!4v1746178513378!5m2!1sen!2sin"
                frameBorder={0}
                style={{ minHeight: 300, border: 0 }}
                allowFullScreen=""
                aria-hidden="false"
                tabIndex={0}
              ></iframe>
            </div>

            <div
              className="col-lg-4 col-md-12 wow fadeInUp"
              data-wow-delay="0.5s"
            >
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        placeholder="Your Name"
                        name="name"
                        onChange={handleChange}
                      />
                      <label htmlFor="name">Your Name</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="Your Email"
                        name="email"
                        onChange={handleChange}
                      />
                      <label htmlFor="email">Your Email</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control"
                        id="subject"
                        placeholder="Subject"
                        name="subject"
                        onChange={handleChange}
                      />
                      <label htmlFor="subject">Subject</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control"
                        placeholder="Leave a message here"
                        id="message"
                        style={{ height: 100 }}
                        defaultValue={''}
                        name="message"
                        onChange={handleChange}
                      />
                      <label htmlFor="message">Message</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button
                      className="w-100 py-3"
                      type="submit"
                      style={{ backgroundColor: '#2d4f83', color: 'white' }}
                    >
                      Send Message
                    </button>
                  </div>
                  <p>{status}</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* contact page end */}
    </div>
  );
}

export default Contact;
