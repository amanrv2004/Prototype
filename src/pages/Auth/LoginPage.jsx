import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const [authState, setAuthState] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!agreed) {
      alert('You must agree to the Terms & Conditions and Privacy Policy.');
      return;
    }
    alert(`Logging in with Email: ${email}`);
    navigate('/dashboard');
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!email) {
      alert('Please provide your registered email.');
      return;
    }
    alert(`OTP sent successfully to: ${email}`);
    setAuthState('forgot-verify');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!otp) {
      alert('Please enter the received OTP.');
      return;
    }
    alert('OTP Verified! You can now reset your password.');
    setAuthState('signin');
  };

  return (
    <div className="figma-auth-page">
      <div className="figma-auth-container">
        
        {/* Left Side: Form Container (centered white card on dark background) */}
        <div className="figma-auth-left-panel">
          <div className="figma-form-outer">
            
            {/* Header title depending on states */}
            <div className="figma-header-title">
              {authState === 'signin' && <h1>WELCOME TO RENTING CARNIVAL</h1>}
              {authState === 'forgot-verify' && <h1>FORGOT PASSWORD</h1>}
            </div>

            {/* Form Card (White Background) */}
            <div className="figma-form-card">
              
              {/* Tabs row for Sign-In and Register (Only in signin state) */}
              {authState === 'signin' && (
                <div className="figma-tabs-bar">
                  <button className="figma-tab-btn active">Sign-In</button>
                  <button className="figma-tab-btn" onClick={() => navigate('/signup')}>Register</button>
                </div>
              )}

              {/* Form Content */}
              {authState === 'signin' && (
                <form onSubmit={handleLoginSubmit} className="figma-actual-form">
                  <div className="figma-form-group">
                    <label htmlFor="figma-email">Email</label>
                    <input
                      type="email"
                      id="figma-email"
                      required
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="figma-form-group">
                    <label htmlFor="figma-password">Password</label>
                    <input
                      type="password"
                      id="figma-password"
                      required
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <label className="figma-agreement-checkbox">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                    />
                    <span>I agree to Renting Carnival Terms & Conditions and Privacy Policy</span>
                  </label>

                  <button type="submit" className="figma-submit-btn">
                    LOGIN
                  </button>
                </form>
              )}

              {/* Forgot OTP Send (Frame 3) */}
              {authState === 'forgot-send' && (
                <div className="figma-forgot-flow-content">
                  <p className="figma-instructions-text">
                    Please provide your registered email to receive an OTP
                  </p>
                  
                  <form onSubmit={handleSendOtp} className="figma-actual-form">
                    <div className="figma-form-group">
                      <label htmlFor="figma-forgot-email">Email</label>
                      <input
                        type="email"
                        id="figma-forgot-email"
                        required
                        placeholder="Enter registered email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <button type="submit" className="figma-submit-btn">
                      SEND OTP
                    </button>
                  </form>
                </div>
              )}

              {/* Forgot OTP Verify (Frame 4) */}
              {authState === 'forgot-verify' && (
                <div className="figma-forgot-flow-content">
                  <p className="figma-instructions-text">
                    Please provide your registered email to receive an OTP
                  </p>
                  
                  <form onSubmit={handleVerifyOtp} className="figma-actual-form">
                    <div className="figma-form-group">
                      <label htmlFor="figma-verify-email">Email</label>
                      <input
                        type="email"
                        id="figma-verify-email"
                        required
                        placeholder="Enter registered email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="figma-form-group">
                      <label htmlFor="figma-otp">Enter Otp</label>
                      <input
                        type="text"
                        id="figma-otp"
                        required
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                      />
                    </div>

                    <button type="submit" className="figma-submit-btn">
                      SUBMIT OTP
                    </button>
                  </form>
                </div>
              )}

            </div>

            {/* Footer option links (Forgot Password or Back to Login) */}
            <div className="figma-form-footer-action">
              {authState === 'signin' ? (
                <button className="figma-footer-link-btn" onClick={() => setAuthState('forgot-send')}>
                  Forgot Password?
                </button>
              ) : (
                <button className="figma-footer-link-btn" onClick={() => setAuthState('signin')}>
                  ALREADY HAVE ACCOUNT?
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Right Side: Staggered Navigation Panel / Figma Illustration */}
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
