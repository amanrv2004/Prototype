import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const [contactInput, setContactInput] = useState('');

  const handleCallbackSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you! We will call you back shortly at: ${contactInput}`);
    setContactInput('');
  };

  return (
    <footer className="main-footer">
      <div className="container">
        {/* Top Call Back & Intro Row */}
        <div className="footer-top-grid">
          <div className="footer-intro-col">
            <Link to="/" className="logo-container footer-logo">
              <span className="logo-renting">RENTING</span>
              <span className="logo-carnival">Carnival</span>
            </Link>
            <p className="footer-desc">
              Find Your Perfect Home, Flatmate & Rental Furniture from Renting Carnival. We offer premium verified properties, roommate matching, and complete home furniture setups.
            </p>

            <div className="browse-by-links">
              <span>Browse by Type:</span>
              <div className="links-flex">
                <Link to="/packages">Package on Rent</Link>
                <Link to="/furniture">Furniture on Rent</Link>
                <Link to="/category-appliances">Appliances on Rent</Link>
                <Link to="/category-fitness">Fitness Equipment</Link>
                <Link to="/category-livingroom">Living Room Setup</Link>
                <Link to="/category-bedroom">Bedroom Setup</Link>
              </div>
            </div>
          </div>

          {/* Callback Form Block */}
          <div className="footer-callback-col">
            <div className="callback-card">
              <h3>Request a Call Back</h3>
              <form onSubmit={handleCallbackSubmit} className="callback-form">
                <input
                  type="text"
                  placeholder="Enter your Email or Contact Number..."
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  required
                  className="callback-input"
                />
                <button type="submit" className="callback-submit-btn" aria-label="Submit">
                  <ArrowRight size={18} />
                </button>
              </form>
              <div className="callback-support-badge">
                <div className="avatar-support-wrapper">
                  {/* Decorative modern support rep icon */}
                  <span className="support-avatar-emoji">👩‍💼</span>
                  <div className="pulse-indicator"></div>
                </div>
                <div>
                  <p className="support-title">Renting Support</p>
                  <p className="support-status">Online • 10-Min Callback</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="footer-links-grid">
          <div className="footer-links-col">
            <h4>RENTING CARNIVAL</h4>
            <ul>
              <li><Link to="/contact">About Us</Link></li>
              <li><Link to="/contact">Culture</Link></li>
              <li><Link to="/contact">Investors</Link></li>
              <li><Link to="/contact">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/contact">Our Benefits</Link></li>
              <li><Link to="/contact">Sitemap</Link></li>
              <li><Link to="/contact">Renting Carnival for Business</Link></li>
              <li><Link to="/contact">AQI</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>INFORMATION</h4>
            <ul>
              <li><Link to="/contact">Blog</Link></li>
              <li><Link to="/contact">Support Home</Link></li>
              <li><Link to="/contact">Documents Required</Link></li>
              <li><Link to="/contact">Annual Returns</Link></li>
              <li><Link to="/contact">Investor Relations</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>POLICIES</h4>
            <ul>
              <li><Link to="/contact">Shipping Policy</Link></li>
              <li><Link to="/contact">Cancellation & Return</Link></li>
              <li><Link to="/contact">Privacy Policy</Link></li>
              <li><Link to="/contact">CSR Policy</Link></li>
              <li><Link to="/contact">Rental Terms & Conditions</Link></li>
              <li><Link to="/contact">Referral Terms & Conditions</Link></li>
              <li><Link to="/contact">Redressal Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Socials & Copyright */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            © 2026. APSR Rental Carnival Private Limited. Made for renters, flatmates and first-time movers.
          </p>

          <div className="social-links-row">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.002 3.002 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


// import React from "react";
// import "./Footer.css";

// import {
//   Facebook,
//   Instagram,
//   Linkedin,
//   Youtube,
//   Globe,
//   Send,
// } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="footer">

//       {/* ================= TOP ================= */}

//       <div className="footer-top">

//         {/* LEFT */}

//         <div className="footer-left">

//           <div className="footer-brand">

//             <img
//               src="/images/logo.png"
//               alt="logo"
//               className="footer-logo"
//             />

//             <div>
//               <h2>
//                 Find Your Perfect Home, Flatmate &
//                 Rental Furniture from Renting Carnival
//               </h2>
//             </div>

//           </div>

//           <div className="footer-description">

//             <div className="footer-links-text">

//               <p>
//                 Browse by Type: Package on Rent in Delhi | Furniture on Rent in
//                 Delhi | Appliances on Rent in Delhi | Electronics on Rent in
//                 Delhi | Baby Furniture | Fitness Equipment | Refrigerator |
//                 Washing Machine | Air Conditioner | Microwave | Dishwasher |
//                 Water Purifier | Bedroom Furniture | Living Room Furniture |
//                 Dining Furniture | Kitchen Furniture
//               </p>

//             </div>

//             <img
//               src="/images/meeting.png"
//               alt=""
//               className="meeting-image"
//             />

//           </div>

//         </div>

//         {/* RIGHT */}

//         <div className="footer-right">

//           <h1>Request a Call Back</h1>

//           <div className="callback-box">

//             <input
//               type="text"
//               placeholder="Enter your Email or Contact Number..."
//             />

//             <button>
//               <Send size={18} />
//             </button>

//           </div>

//           <img
//             src="/images/support-girl.png"
//             alt=""
//             className="support-image"
//           />

//         </div>

//       </div>

//       {/* ================= MIDDLE ================= */}

//       <div className="footer-middle">

//         <div>

//           <h3>RENTING CARNIVAL</h3>

//           <a href="/">About Us</a>
//           <a href="/">Culture</a>
//           <a href="/">Investors</a>
//           <a href="/">Careers</a>
//           <a href="/">Contact</a>
//           <a href="/">Our Benefits</a>
//           <a href="/">Sitemap</a>
//           <a href="/">B2B</a>
//           <a href="/">AQI</a>

//         </div>

//         <div>

//           <h3>INFORMATION</h3>

//           <a href="/">Blog</a>
//           <a href="/">Support Home</a>
//           <a href="/">Documents Required</a>
//           <a href="/">Annual Returns</a>
//           <a href="/">Investor Relations</a>

//         </div>

//         <div>

//           <h3>POLICIES</h3>

//           <a href="/">Shipping Policy</a>
//           <a href="/">Cancellation & Return</a>
//           <a href="/">Privacy Policy</a>
//           <a href="/">CSR Policy</a>
//           <a href="/">Rental Terms</a>
//           <a href="/">Referral Terms</a>
//           <a href="/">Redressal Policy</a>

//         </div>

//       </div>

//       {/* ================= BOTTOM ================= */}

//       <div className="footer-bottom">

//         <p>© 2026 APSR Renting Carnival Private Limited.</p>

//         <p>
//           Made for renters, flatmates and first-time movers.
//         </p>

//         <div className="socials">

//           <a href="#">
//             <Facebook size={18} />
//           </a>

//           <a href="#">
//             <Globe size={18} />
//           </a>

//           <a href="#">
//             <Instagram size={18} />
//           </a>

//           <a href="#">
//             <Linkedin size={18} />
//           </a>

//           <a href="#">
//             <Youtube size={18} />
//           </a>

//         </div>

//       </div>

//     </footer>
//   );
// }