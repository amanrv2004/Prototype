import React, { useState } from 'react';
import './DashboardPage.css';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('rentals');

  const rentedItems = [
    {
      id: 'itm1',
      name: 'Stuart Queen Bed (Wood)',
      price: '₹333/mo',
      startDate: '12 Jan 2026',
      status: 'Active',
      image: '/images/Bedroom.png'
    },
    {
      id: 'itm2',
      name: '3-Seater Premium Sofa',
      price: '₹425/mo',
      startDate: '12 Jan 2026',
      status: 'Active',
      image: '/images/Living Room.png'
    },
    {
      id: 'itm3',
      name: 'Single Door Refrigerator (190L)',
      price: '₹350/mo',
      startDate: '15 Mar 2026',
      status: 'Active',
      image: '/images/Appliances.png'
    }
  ];

  const tickets = [
    { id: 'TKT-1092', subject: 'Wardrobe door alignment issue', date: '28 Jun 2026', status: 'Scheduled for July 4th' },
    { id: 'TKT-1044', subject: 'Billing cycle modification', date: '14 Feb 2026', status: 'Resolved' }
  ];

  const handleSupportTicket = (e) => {
    e.preventDefault();
    alert('Support Ticket Raised successfully! Our team will contact you within 2 hours.');
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        
        {/* Profile / Stats Header */}
        <header className="dashboard-welcome-banner">
          <div className="welcome-left">
            <span className="user-avatar-emoji">👤</span>
            <div>
              <h1>Welcome Back, Rahul!</h1>
              <p className="userid-text">Customer ID: <strong>RC-92841</strong> | Member since Jan 2026</p>
            </div>
          </div>
          
          <div className="welcome-right-billing">
            <div className="billing-meta">
              <span className="label">Monthly Rental Due:</span>
              <span className="value">₹ 1,108</span>
            </div>
            <div className="billing-meta">
              <span className="label">Due Date:</span>
              <span className="value text-orange">05 July 2026</span>
            </div>
            <button className="pay-rent-btn" onClick={() => alert('Payment completed successfully via Renting Carnival Gateway!')}>
              Pay Now
            </button>
          </div>
        </header>

        {/* Dashboard Content Grid */}
        <div className="dashboard-layout-grid">
          
          {/* Main Content Area */}
          <div className="dashboard-main-block">
            {/* Tabs Navigation */}
            <div className="dashboard-tabs-bar">
              <button 
                className={`dash-tab ${activeTab === 'rentals' ? 'active' : ''}`}
                onClick={() => setActiveTab('rentals')}
              >
                My Active Rentals
              </button>
              <button 
                className={`dash-tab ${activeTab === 'payments' ? 'active' : ''}`}
                onClick={() => setActiveTab('payments')}
              >
                Payment History
              </button>
              <button 
                className={`dash-tab ${activeTab === 'service' ? 'active' : ''}`}
                onClick={() => setActiveTab('service')}
              >
                Service Requests
              </button>
            </div>

            {/* Tab content: Active Rentals */}
            {activeTab === 'rentals' && (
              <div className="active-rentals-list">
                {rentedItems.map((item) => (
                  <div key={item.id} className="rented-item-card">
                    <img src={item.image} alt={item.name} className="rented-item-img" />
                    <div className="rented-item-body">
                      <div className="item-title-row">
                        <h3>{item.name}</h3>
                        <span className="status-badge-active">{item.status}</span>
                      </div>
                      <div className="item-meta-row">
                        <span>Monthly Cost: <strong>{item.price}</strong></span>
                        <span>Rented on: {item.startDate}</span>
                      </div>
                      <div className="item-actions">
                        <button className="action-btn outline" onClick={() => alert(`Return process initiated for ${item.name}`)}>
                          Return Item
                        </button>
                        <button className="action-btn outline" onClick={() => alert(`Tenure extension requested for ${item.name}`)}>
                          Extend Tenure
                        </button>
                        <button className="action-btn solid" onClick={() => setActiveTab('service')}>
                          Raise Support Ticket
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab content: Payment History */}
            {activeTab === 'payments' && (
              <div className="payment-history-table-card">
                <table className="payments-table">
                  <thead>
                    <tr>
                      <th>Invoice ID</th>
                      <th>Billing Month</th>
                      <th>Amount Paid</th>
                      <th>Paid On</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>#INV-6541</td>
                      <td>June 2026</td>
                      <td>₹ 1,108</td>
                      <td>04 Jun 2026</td>
                      <td><span className="pay-status success">Paid</span></td>
                    </tr>
                    <tr>
                      <td>#INV-5899</td>
                      <td>May 2026</td>
                      <td>₹ 1,108</td>
                      <td>03 May 2026</td>
                      <td><span className="pay-status success">Paid</span></td>
                    </tr>
                    <tr>
                      <td>#INV-5110</td>
                      <td>April 2026</td>
                      <td>₹ 1,108</td>
                      <td>05 Apr 2026</td>
                      <td><span className="pay-status success">Paid</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab content: Service Requests */}
            {activeTab === 'service' && (
              <div className="service-requests-block">
                <div className="raise-request-card">
                  <h3>File a New Service Request</h3>
                  <form onSubmit={handleSupportTicket} className="raise-request-form">
                    <div className="form-group">
                      <label>Select Rented Item</label>
                      <select required>
                        <option value="">Choose item...</option>
                        {rentedItems.map(item => (
                          <option key={item.id} value={item.id}>{item.name}</option>
                        ))}
                        <option value="other">Other / General Support</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Describe the Issue</label>
                      <textarea placeholder="Tell us what needs fixing or replacement..." required rows={3}></textarea>
                    </div>

                    <button type="submit" className="submit-tkt-btn">Submit Request</button>
                  </form>
                </div>

                <div className="recent-tickets-list">
                  <h3>Recent Tickets</h3>
                  {tickets.map((tkt) => (
                    <div key={tkt.id} className="ticket-card">
                      <div className="tkt-header">
                        <strong>{tkt.id}</strong>
                        <span className="tkt-date">{tkt.date}</span>
                      </div>
                      <p className="tkt-subject">{tkt.subject}</p>
                      <div className="tkt-status-row">
                        <span>Status:</span>
                        <strong className="tkt-status-val">{tkt.status}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Area */}
          <aside className="dashboard-sidebar-panels">
            {/* Quick Actions / Verification Card */}
            <div className="verification-status-card">
              <h3>KYC & Listing Flow</h3>
              <p>Verify your details to enable instant booking options.</p>
              
              <div className="flow-checklist">
                <div className="check-item done">
                  <span className="chk-box">✓</span>
                  <span>Tenant Verification</span>
                </div>
                <div className="check-item">
                  <span className="chk-box">○</span>
                  <span>Owner Verification</span>
                </div>
                <div className="check-item">
                  <span className="chk-box">○</span>
                  <span>PG / Property Listing Flow</span>
                </div>
              </div>

              <button className="start-verification-btn" onClick={() => alert('Initializing Tenant/Owner verification popup flow...')}>
                Verify My Account
              </button>
            </div>

            {/* Refer & Earn Banner */}
            <div className="referral-banner-orange">
              <h3>Refer & Earn!</h3>
              <p>Invite friends to rent furniture or flats. You both get <strong>₹500</strong> wallet cash.</p>
              <div className="referral-code-badge">
                <span>YOUR CODE:</span>
                <strong>RAHUL500</strong>
              </div>
              <button className="refer-share-btn" onClick={() => alert('Referral link copied to clipboard!')}>
                Copy Link
              </button>
            </div>
          </aside>

        </div>

      </div>
    </div>
  );
}
