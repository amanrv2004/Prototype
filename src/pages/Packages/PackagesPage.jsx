import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Info, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import packageHeroImg from '../../assets/PackagePage Image .png';
import './PackagesPage.css';

export default function PackagesPage() {
  const navigate = useNavigate();
  const [tenure, setTenure] = useState('half-yearly'); // 'half-yearly' or 'annually'
  const [faqOpen, setFaqOpen] = useState({ 0: false, 1: false, 2: false });

  const toggleFaq = (index) => {
    setFaqOpen(prev => ({ ...prev, [index]: !prev[index] }));
  };

  // Plans details
  const plans = [
    {
      id: 'luxury',
      name: 'Luxury',
      monthlyPriceHalfYearly: 7999,
      monthlyPriceAnnually: 7199,
      productsCount: 14,
      tag: 'Access to 150+ Products'
    },
    {
      id: 'comfort',
      name: 'Comfort',
      monthlyPriceHalfYearly: 6899,
      monthlyPriceAnnually: 6209,
      productsCount: 12,
      tag: 'Access to 150+ Products'
    },
    {
      id: 'premium',
      name: 'Premium',
      monthlyPriceHalfYearly: 5799,
      monthlyPriceAnnually: 5219,
      productsCount: 8,
      tag: 'Access to 150+ Products'
    },
    {
      id: 'basic',
      name: 'Basic',
      monthlyPriceHalfYearly: 4799,
      monthlyPriceAnnually: 4319,
      productsCount: 6,
      tag: 'Access to 150+ Products'
    },
    {
      id: 'essential',
      name: 'Essential',
      monthlyPriceHalfYearly: 2999,
      monthlyPriceAnnually: 2699,
      productsCount: 3,
      tag: 'Access to 150+ Products'
    }
  ];

  // Table Features comparison rows
  const comparisonFeatures = [
    { name: 'Free delivery & setup', essential: true, basic: true, premium: true, comfort: true, luxury: true },
    { name: 'Swap products anytime', essential: false, basic: true, premium: true, comfort: true, luxury: true },
    { name: 'Premium product range', essential: false, basic: false, premium: true, comfort: true, luxury: true },
    { name: 'White-glove delivery', essential: true, basic: false, premium: false, comfort: true, luxury: true },
    { name: 'Dedicated account manager', essential: false, basic: false, premium: false, comfort: false, luxury: true }
  ];

  const handleSelectPlan = (plan) => {
    alert(`Selected ${plan.name} Plan! Directing to configuration selection page...`);
    navigate('/category-selection');
  };

  return (
    <div className="packages-page">
      
      {/* Hero Header Section */}
      <section className="packages-hero" style={{ background: 'none', padding: '0', border: 'none' }}>
        <div className="container">
          <div className="packages-hero-banner-container" style={{ marginTop: '40px' }}>
            <img 
              src={packageHeroImg} 
              alt="Renting Carnival Packages Showcase" 
              style={{ width: '100%', height: 'auto', objectFit: 'contain', borderRadius: '0' }} 
            />
          </div>
        </div>
      </section>

      <section className="packages-grid-section">
        <div className="container">
          
          <div className="section-header-row">
            <h2>Most Popular Packages</h2>
            
            <div className="tenure-toggle-container">
              <button 
                className={`tenure-btn ${tenure === 'half-yearly' ? 'active' : ''}`}
                onClick={() => setTenure('half-yearly')}
              >
                Half Yearly
              </button>
              <button 
                className={`tenure-btn ${tenure === 'annually' ? 'active' : ''}`}
                onClick={() => setTenure('annually')}
              >
                Annually <span className="discount-lbl">10% OFF</span>
              </button>
            </div>
          </div>

          <div className="plans-cards-grid">
            {plans.map((plan) => {
              const currentPrice = tenure === 'half-yearly' ? plan.monthlyPriceHalfYearly : plan.monthlyPriceAnnually;
              return (
                <div key={plan.id} className={`plan-card ${plan.id === 'premium' ? 'popular-card-highlight' : ''}`}>
                  {plan.id === 'premium' && <span className="popular-badge">Most Popular</span>}
                  
                  <div className="plan-card-header">
                    <h3>{plan.name}</h3>
                    <span className="product-access-lbl">{plan.tag}</span>
                  </div>

                  <div className="plan-price-block">
                    <span className="currency-symbol">₹</span>
                    <span className="price-num">{currentPrice.toLocaleString('en-IN')}</span>
                    <span className="price-period">/month</span>
                  </div>

                  <div className="plan-meta-details">
                    <span className="meta-icon">📦</span>
                    <strong>{plan.productsCount} Products</strong> included
                  </div>

                  <button 
                    className="btn-select-plan"
                    onClick={() => handleSelectPlan(plan)}
                  >
                    Select Plan
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Comparison Table */}
      <section className="comparison-table-section">
        <div className="container">
          <h2>What's Included in Each Plan</h2>
          
          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Features</th>
                  <th>Essential</th>
                  <th>Basic</th>
                  <th>Premium</th>
                  <th>Comfort</th>
                  <th>Luxury</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, idx) => (
                  <tr key={idx}>
                    <td className="feature-name-col">{row.name}</td>
                    <td>{row.essential ? <Check className="check-green" size={20} /> : <span className="cross-grey">-</span>}</td>
                    <td>{row.basic ? <Check className="check-green" size={20} /> : <span className="cross-grey">-</span>}</td>
                    <td>{row.premium ? <Check className="check-green" size={20} /> : <span className="cross-grey">-</span>}</td>
                    <td>{row.comfort ? <Check className="check-green" size={20} /> : <span className="cross-grey">-</span>}</td>
                    <td>{row.luxury ? <Check className="check-green" size={20} /> : <span className="cross-grey">-</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* How it works */}
      <section className="how-it-works-section">
        <div className="container">
          <h2>How it works</h2>
          
          <div className="steps-cards-flex">
            <div className="step-card">
              <div className="step-num">1</div>
              <h4>Select a plan</h4>
              <p>Pick from our Essential, Basic, Premium, Comfort, or Luxury monthly packages.</p>
            </div>
            
            <div className="step-card">
              <div className="step-num">2</div>
              <h4>Add Products to your cart</h4>
              <p>Browse through bedroom, living room, study, or appliance catalogs and add items.</p>
            </div>

            <div className="step-card">
              <div className="step-num">3</div>
              <h4>Pay the Rent & Security</h4>
              <p>Secure checkouts with low refundable security deposits and zero hidden charges.</p>
            </div>

            <div className="step-card">
              <div className="step-num">4</div>
              <h4>Complete the KYC Process</h4>
              <p>Quick digital identity and document verification within 10 minutes.</p>
            </div>

            <div className="step-card">
              <div className="step-num">5</div>
              <h4>Schedule your free Delivery & Setup</h4>
              <p>Get all items delivered, assembled, and set up by our white-glove logistics team.</p>
            </div>
          </div>

        </div>
      </section>

      {/* FAQs Section */}
      <section className="faqs-accordion-section">
        <div className="container">
          <h2>Frequently asked questions</h2>
          
          <div className="faq-accordions-list">
            
            <div className="faq-acc-item">
              <div className="faq-header" onClick={() => toggleFaq(0)}>
                <h4>What is Package offered in Renting Carnival?</h4>
                <span>{faqOpen[0] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</span>
              </div>
              {faqOpen[0] && (
                <div className="faq-body">
                  <p>Packages are bundled monthly subscription plans where you can choose a set number of items (from 3 up to 14 products) from our entire catalogue of furniture, home decor, and appliances for one flat monthly rate.</p>
                </div>
              )}
            </div>

            <div className="faq-acc-item">
              <div className="faq-header" onClick={() => toggleFaq(1)}>
                <h4>How can I subscribe to Package by Renting Carnival?</h4>
                <span>{faqOpen[1] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</span>
              </div>
              {faqOpen[1] && (
                <div className="faq-body">
                  <p>Simply choose your preferred plan tenure (half-yearly or annually), click Select Plan, customize your item list, submit KYC documents, and schedule free delivery.</p>
                </div>
              )}
            </div>

            <div className="faq-acc-item">
              <div className="faq-header" onClick={() => toggleFaq(2)}>
                <h4>What are the different subscription plans available?</h4>
                <span>{faqOpen[2] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</span>
              </div>
              {faqOpen[2] && (
                <div className="faq-body">
                  <p>We offer 5 flexible levels: Essential (3 items), Basic (6 items), Premium (8 items), Comfort (12 items), and Luxury (14 items) to cover studio apartments, PGs, up to large family homes.</p>
                </div>
              )}
            </div>

          </div>

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button className="btn-see-more" onClick={() => alert('Loading more FAQs...')}>SEE MORE</button>
          </div>
        </div>
      </section>

    </div>
  );
}
