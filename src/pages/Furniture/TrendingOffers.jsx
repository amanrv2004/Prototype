import React from 'react';

export default function TrendingOffers() {
  const coupons = [
    { value: '100', category: 'Water Purifier', code: 'WTR100' },
    { value: '200', category: 'Beds & Storage', code: 'BED200' },
    { value: '500', category: 'Air Conditioner', code: 'AC500' },
    { value: '700', category: 'Air Purifier', code: 'AP700' }
  ];

  return (
    <section className="trending-offers-section">
      <div className="container">
        <h2 className="section-title">
          Trending <span className="highlight-orange">Offers & Discounts</span>
        </h2>

        <div className="coupons-grid">
          {coupons.map((coupon, idx) => (
            <div key={idx} className="coupon-ticket">
              {/* Left Side: Value */}
              <div className="coupon-left">
                <span className="gift-text">Gift Voucher</span>
                <span className="coupon-amount">₹{coupon.value}</span>
                <span className="coupon-code">CODE: {coupon.code}</span>
              </div>
              
              {/* Ticket divider notch */}
              <div className="coupon-divider">
                <div className="notch top"></div>
                <div className="line"></div>
                <div className="notch bottom"></div>
              </div>

              {/* Right Side: Category */}
              <div className="coupon-right">
                <span className="category-title">{coupon.category}</span>
                <span className="valid-text">Limited Offer</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
