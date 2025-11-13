import React, { useState, useEffect } from 'react';
import './About.css';
import Footer from '../Footer/Footer';
import { FaCheckCircle, FaGlobe, FaLeaf, FaLightbulb, FaUsers, FaPlane } from 'react-icons/fa';
import { getabout } from '../../services/tourandtravelsservices';

function About() {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const data = await getabout();
        setTeam(data?.Team || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAboutData();
  }, []);

  return (
    <div>
      <br />
      {/* About Section */}
      <div className="container">
        <div className="styled-title">
          <h2>About</h2>
          <p className="subtitle">Where Every Mile Is Backed by Confidence</p>
          <div className="custom-underline"></div>
        </div>
      </div>

      {/* Who We Are */}
      <div className="container">
        <section className="who-section">
          <div className="who-container">
            <div className="who-left">
              <div className="circle-image">
                <img
                  src="https://t3.ftcdn.net/jpg/02/87/31/40/240_F_287314014_VgD1U91ctxG1EN2J8pUy2W6TRmtoAbOV.jpg"
                  alt="About Us"
                />
              </div>
            </div>
            <div className="who-right">
              <div className="styled-title">
                <h2>Who We Are</h2>
                <p className="subtitle">Where Every Journey Begins with Trust</p>
                <div className="custom-underline"></div>
              </div>
              <div className="highlight-box">
                <p>
                  <strong>Umiya Tour & Travels</strong> is a Gujarat-based travel company dedicated to creating memorable journeys across India. Whether you're a solo traveler, a family, or a group of friends, we design tailor-made travel experiences to suit every explorer's dream.
                </p>
                <p>
                  Since our inception, we’ve proudly served thousands of happy travelers by providing quality services, budget-friendly packages, and genuine hospitality. We believe that travel is not just about reaching a destination — it’s about the stories you gather along the way.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Our Mission */}
      <div className='mission'>
        <div className="container">
          <section className="who-section">
            <div className="who-container">
              <div className="who-right">
                <div className="styled-title">
                  <h2>Our Mission</h2>
                  <p className="subtitle">Inspiring Journeys, Enriching Lives — One Destination at a Time</p>
                  <div className="custom-underline"></div>
                </div>
                <div className="highlight-box1">
                  <p>
                    At <strong>Umiya Tour & Travels</strong>, our mission is to make travel easy, affordable, and deeply enriching. We aim to craft personalized, culturally immersive, and safe travel experiences that connect people with the heart and soul of India.
                  </p>
                  <ul className="values">
                    <li><FaPlane className="icon" /> Customer-first approach</li>
                    <li><FaLeaf className="icon" /> Responsible & eco-friendly tourism</li>
                    <li><FaCheckCircle className="icon" /> Affordable quality services</li>
                    <li><FaUsers className="icon" /> Authentic local experiences</li>
                  </ul>
                </div>
              </div>
              <div className="vertical-divider"></div>
              <div className="who-left">
                <div className="circle-image">
                  <img
                    src="https://t3.ftcdn.net/jpg/01/41/29/04/240_F_141290438_26HmbqgkNCfZpgkizKA8RtdzrtTmaGbT.jpg"
                    alt="Mission"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      {/* Our Vision */}
      <div className="container">
        <section className="who-section">
          <div className="who-container">
            <div className="who-left">
              <div className="circle-image">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWgmZGiiDsmBQuz5hzwcJ87-8LqGOzWNoNEA&s"
                  alt="Vision"
                />
              </div>
            </div>
            <div className="who-right">
              <div className="styled-title">
                <h2>Our Vision</h2>
                <p className="subtitle">Empowering Exploration, Shaping Tomorrow’s Travel Experiences</p>
                <div className="custom-underline"></div>
              </div>
              <div className="highlight-box">
                <p>
                  Our vision is to become India’s most trusted and loved travel partner, recognized globally for delivering unmatched hospitality, innovation in itineraries, and a human touch in every journey.
                </p>
                <ul className="values">
                  <li><FaGlobe className="icon" /> Expand to global markets with India-focused travel</li>
                  <li><FaUsers className="icon" /> Empower local communities through tourism</li>
                  <li><FaLeaf className="icon" /> Promote lesser-known destinations responsibly</li>
                  <li><FaLightbulb className="icon" /> Embrace digital innovation for seamless travel</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Meet Our Team */}
      <div className='team'>
        <section className="team-section">
          <div className="styled-title">
            <h2 className="team">Meet Our Team</h2>
            <p className="subtitle">
              The Passionate Minds Behind Your Journey
            </p>
            <div className="custom-underline"></div>
          </div>
          <br />
          <div className="team-container">
            {team.map((member, index) => (
              <div className="team-card" key={index}>
                <img src={member.image} alt={member.name} className="team-img" />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
