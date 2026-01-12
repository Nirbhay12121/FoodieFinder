import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const about = ["Who We Are", "Blog", "Work With Us", "Investor Relations", "Report Fraud", "Press Kit", "Contact Us"];
  const zomaverse = ["Zomato", "Blinkit", "Feeding India", "Hyperpure", "Zomato Live", "Zomaland", "Weather Union"];
  const restaurants = ["Partner With Us", "Apps For You"];
  const legal = ["Privacy", "Security", "Terms"];

  return (
    <footer className="site-footer">
      <div className="footer-overlay" />
      <div className="footer-container">
        <div className="footer-column">
          <h4 className="footer-title">FoodieFinder</h4>
          <p>India | English</p>
        </div>

        <div className="footer-column">
          <h4 className="footer-title">About FoodieFinder</h4>
          <ul className="footer-links">
            {about.map((item) => (
              <li key={item}><a href={`#${item.replace(/\s+/g, '').toLowerCase()}`} className="footer-link">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-title">Zomaverse</h4>
          <ul className="footer-links">
            {zomaverse.map((item) => (
              <li key={item}><a href={`#${item.replace(/\s+/g, '').toLowerCase()}`} className="footer-link">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-title">For Restaurants</h4>
          <ul className="footer-links">
            {restaurants.map((item) => (
              <li key={item}><a href={`#${item.replace(/\s+/g, '').toLowerCase()}`} className="footer-link">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-title">Learn More</h4>
          <ul className="footer-links">
            {legal.map((item) => (
              <li key={item}><a href={`#${item.toLowerCase()}`} className="footer-link">{item}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-follow">
          <h4 className="footer-title">Follow Us</h4>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/nirbhay39/" aria-label="LinkedIn" className="social-link"><FaLinkedin size={20} /></a>
            <a href="https://www.facebook.com/nirbhay.empire" aria-label="Facebook" className="social-link"><FaFacebook size={20} /></a>
            <a href="#" aria-label="Twitter" className="social-link"><FaTwitter size={20} /></a>
            <a href="#" aria-label="Instagram" className="social-link"><FaInstagram size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
