import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPinterestP,
} from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <div className="footer-wrapper-tanishq">
        {/* =================================
          1. THE "TANISHQ" CURVE (Convex Arch)
          ================================= */}
        <div className="curve-divider-top">
          <svg
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            {/* A single smooth hill curve */}
            <path
              d="M0,60 C300,130 900,130 1200,60 L1200,120 L0,120 Z"
              className="shape-fill"
            ></path>
          </svg>
        </div>

        {/* =================================
          2. FOOTER CONTENT
          ================================= */}
        <footer className="tanishq-footer-content">
          <Container>
            {/* --- Row 1: Socials & Brand --- */}
            <Row className="justify-content-between align-items-center mb-5">
              <Col md={4} className="text-center text-md-start">
                <h2 className="footer-brand-tanishq">TSJ</h2>
              </Col>
              <Col md={4} className="text-center">
                {/* Optional: A small decorative icon or text here */}
                <span className="est-text">EST. 1995</span>
              </Col>
              <Col md={4}>
                <div className="social-icons-tanishq">
                  <a href="#">
                    <FaFacebookF />
                  </a>
                  <a href="#">
                    <FaTwitter />
                  </a>
                  <a href="#">
                    <FaInstagram />
                  </a>
                  <a href="#">
                    <FaYoutube />
                  </a>
                  <a href="#">
                    <FaPinterestP />
                  </a>
                </div>
              </Col>
            </Row>

            <hr className="tanishq-divider" />

            {/* --- Row 2: Links Grid --- */}
            <Row className="gy-5 mt-2">
              {/* Useful Links */}
              <Col lg={4} md={6} xs={6}>
                <h5 className="footer-heading-tanishq">Useful Links</h5>
                <ul className="footer-links-tanishq">
                  <li>
                    <Link to="/delivery">Delivery Information</Link>
                  </li>
                  <li>
                    <Link to="/shipping">International Shipping</Link>
                  </li>
                  <li>
                    <Link to="/payment">Payment Options</Link>
                  </li>
                  <li>
                    <Link to="/track">Track Your Order</Link>
                  </li>
                  <li>
                    <Link to="/returns">Returns</Link>
                  </li>
                  <li>
                    <Link to="/stores">Find a Store</Link>
                  </li>
                </ul>
              </Col>

              {/* Information */}
              <Col lg={4} md={6} xs={6}>
                <h5 className="footer-heading-tanishq">Information</h5>
                <ul className="footer-links-tanishq">
                  <li>
                    <Link to="/careers">Careers</Link>
                  </li>
                  <li>
                    <Link to="/blog">Blog</Link>
                  </li>
                  <li>
                    <Link to="/offers">Offers & Contest Details</Link>
                  </li>
                  <li>
                    <Link to="/help">Help & FAQs</Link>
                  </li>
                  <li>
                    <Link to="/about">About TSJ</Link>
                  </li>
                </ul>
              </Col>

              {/* Contact & Support */}
              <Col lg={4} md={6}>
                <h5 className="footer-heading-tanishq">Contact Us</h5>
                <div className="contact-tanishq">
                  <p>
                    <strong>Write to Us</strong>
                    <br />
                    customercare@TSJ.com
                  </p>
                  <p>
                    <strong>Call Us</strong>
                    <br />
                    1800-123-4567{" "}
                    <span className="small-text">(10 AM - 7 PM)</span>
                  </p>
                  <Button variant="outline-dark" className="chat-btn-tanishq">
                    Chat With Us
                  </Button>
                </div>
              </Col>

              {/* Download App / Newsletter */}
              {/* <Col lg={3} md={6}>
                <h5 className="footer-heading-tanishq">Download The App</h5>
                <p className="footer-text-tanishq">
                  Get exclusive offers and browse our latest collections on the
                  go.
                </p>
                <div className="app-badges">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Google Play"
                    width="120"
                  />
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                    alt="App Store"
                    width="120"
                    className="mt-2"
                  />
                </div>
              </Col> */}
            </Row>

            {/* --- Row 3: Copyright --- */}
            <div className="footer-bottom-tanishq">
              <Row>
                <Col md={12} className="text-center">
                  <p>
                    &copy; 2024 TSJ. All Rights Reserved. |{" "}
                    <Link to="/privacy">Privacy Policy</Link> |{" "}
                    <Link to="/terms">Terms of Use</Link>
                  </p>
                </Col>
              </Row>
            </div>
          </Container>
        </footer>
      </div>
      <style>
        {`
      .footer-wrapper-tanishq {
  position: relative;
  width: 100%;
  margin-top: 80px; /* Space from previous section */
}

/* =========================================
   THE CONVEX CURVE (The "Hill" Shape)
   ========================================= */
.curve-divider-top {
  position: absolute;
  top: -45px; /* Pulls the curve UP */
  left: 0;
  width: 100%;
  overflow: hidden;
  line-height: 0;
  z-index: 1; /* Sits on top of the white page background */
}

.curve-divider-top svg {
  position: relative;
  display: block;
  width: calc(100% + 1.3px);
  height: 50px; /* Height of the curve */
}

.curve-divider-top .shape-fill {
  fill: #faded8ff; /* MUST Match Footer Background */
}

/* =========================================
   FOOTER CONTENT STYLING
   ========================================= */
.tanishq-footer-content {
  background-color: #faded8ff; /* Tanishq Pale Pink/Rose */
  color: #832729; /* Tanishq Deep Maroon */
  padding-top: 40px;
  padding-bottom: 20px;
}

/* --- Brand & Est --- */
.footer-brand-tanishq {
  font-family: var(--font-heading);
  font-size: 2.2rem;
  font-weight: 700;
  color: #832729;
  margin: 0;
}

.est-text {
  font-family: var(--font-body);
  font-size: 0.8rem;
  letter-spacing: 3px;
  color: rgba(131, 39, 41, 0.6);
}

/* --- Social Icons --- */
.social-icons-tanishq {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
}

.social-icons-tanishq a {
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: #fff;
  color: #832729;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 5px rgba(131, 39, 41, 0.1);
}

.social-icons-tanishq a:hover {
  background-color: #832729;
  color: #fff;
  transform: translateY(-3px);
}

.tanishq-divider {
  border-color: rgba(131, 39, 41, 0.15);
  margin-bottom: 30px;
}

/* --- Links --- */
.footer-heading-tanishq {
  font-family: var(--font-body); /* Tanishq uses clean sans-serif for headings */
  font-size: 0.95rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #832729;
  margin-bottom: 20px;
  letter-spacing: 0.5px;
}

.footer-links-tanishq {
  list-style: none;
  padding: 0;
}

.footer-links-tanishq li {
  margin-bottom: 10px;
}

.footer-links-tanishq a {
  text-decoration: none;
  color: #5d4037; /* Softer Brown/Maroon */
  font-size: 0.9rem;
  transition: padding-left 0.3s ease, color 0.3s ease;
}

.footer-links-tanishq a:hover {
  color: #832729;
  padding-left: 5px;
  font-weight: 600;
}

/* --- Contact & App --- */
.contact-tanishq p {
  font-size: 0.9rem;
  color: #5d4037;
  margin-bottom: 15px;
}

.contact-tanishq strong {
  color: #832729;
  font-family: var(--font-heading);
  font-size: 1rem;
}

.small-text {
  font-size: 0.8rem;
  color: #888;
}

.chat-btn-tanishq {
  border-color: #832729;
  color: #832729;
  font-size: 0.85rem;
  padding: 8px 20px;
  border-radius: 20px; /* Pill shape */
  margin-top: 5px;
}

.chat-btn-tanishq:hover {
  background-color: #832729;
  color: #fff;
}

.footer-text-tanishq {
  font-size: 0.9rem;
  color: #5d4037;
  margin-bottom: 15px;
}

.app-badges img {
  cursor: pointer;
  transition: opacity 0.3s;
}
.app-badges img:hover {
  opacity: 0.8;
}

/* --- Copyright --- */
.footer-bottom-tanishq {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid rgba(131, 39, 41, 0.1);
  font-size: 0.8rem;
  color: #5d4037;
}

.footer-bottom-tanishq a {
  color: #832729;
  text-decoration: none;
  margin: 0 5px;
}

/* --- Mobile Responsiveness --- */
@media (max-width: 768px) {
  .social-icons-tanishq {
    justify-content: center;
    margin-top: 15px;
  }
  .curve-divider-top svg {
    height: 30px; /* Smaller curve on mobile */
  }
  .curve-divider-top {
    top: -25px;
  }
}
      `}
      </style>
    </>
  );
};

export default Footer;
