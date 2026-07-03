import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

export default function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [referral, setReferral] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!agreed) {
      alert('You must agree to the Terms & Conditions and Privacy Policy.');
      return;
    }
    if (password !== confirmPassword) {
      alert('Confirm password does not match.');
      return;
    }
    alert(`Account created successfully for: ${name}`);
    navigate('/dashboard');
  };

  return (
    <div className="figma-auth-page">
      <div className="figma-auth-container">
        
        {/* Left Side: Form Container (centered white card on dark background) */}
        <div className="figma-auth-left-panel">
          <div className="figma-form-outer">
            
            {/* Header: WELCOME TO RENTING CARNIVAL */}
            <div className="figma-header-title">
              <h1>WELCOME TO RENTING CARNIVAL</h1>
            </div>

            {/* Form Card (White Background) */}
            <div className="figma-form-card">
              
              {/* Tabs row for Sign-In and Register */}
              <div className="figma-tabs-bar">
                <button className="figma-tab-btn" onClick={() => navigate('/login')}>Sign-In</button>
                <button className="figma-tab-btn active">Register</button>
              </div>

              {/* Form Content */}
              <form onSubmit={handleRegisterSubmit} className="figma-actual-form">
                <div className="figma-form-group">
                  <label htmlFor="figma-fullname">Full Name</label>
                  <input
                    type="text"
                    id="figma-fullname"
                    required
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="figma-form-group">
                  <label htmlFor="figma-signup-email">Email</label>
                  <input
                    type="email"
                    id="figma-signup-email"
                    required
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="figma-form-group">
                  <label htmlFor="figma-mobile">Mobile Number</label>
                  <input
                    type="tel"
                    id="figma-mobile"
                    required
                    placeholder="Enter mobile number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </div>

                <div className="figma-form-group">
                  <label htmlFor="figma-signup-password">Password</label>
                  <input
                    type="password"
                    id="figma-signup-password"
                    required
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="figma-form-group">
                  <label htmlFor="figma-confirm">Confirm Password</label>
                  <input
                    type="password"
                    id="figma-confirm"
                    required
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                <div className="figma-form-group">
                  <label htmlFor="figma-referral">Refferal Id (If any)</label>
                  <input
                    type="text"
                    id="figma-referral"
                    placeholder="Enter referral id"
                    value={referral}
                    onChange={(e) => setReferral(e.target.value)}
                  />
                </div>

                <label className="figma-agreement-checkbox">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                  />
                  <span>I agree to Boss Algo Terms & Conditions and Privacy Policy</span>
                </label>

                <button type="submit" className="figma-submit-btn">
                  REGISTER
                </button>
              </form>

            </div>

          </div>
        </div>
        <div className="figma-auth-right-panel">
          <div className="figma-illustration-container">
            <img 
              src="/Login and Signup Image/login and signup.png" 
              alt="Login and Signup Illustration" 
              className="figma-auth-graphic" 
            />
          </div>
        </div>

      </div>
    </div>
  );
}
