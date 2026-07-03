import React from 'react';
import { Smile, Home, Users, Package, Star } from 'lucide-react';
import './Stats.css';

export default function Stats() {
  const statsList = [
    {
      icon: <Smile size={32} className="text-orange" />,
      value: '10000+',
      label: 'Happy Customers'
    },
    {
      icon: <Home size={32} className="text-orange" />,
      value: '5000+',
      label: 'Properties Listed'
    },
    {
      icon: <Users size={32} className="text-orange" />,
      value: '2000+',
      label: 'Flatmate Matches'
    },
    {
      icon: <Package size={32} className="text-orange" />,
      value: '300+',
      label: 'Products Listed'
    },
    {
      icon: <Star size={32} className="text-orangefill text-orange" />,
      value: '4.7/5',
      label: 'Average Rating'
    }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <h3 className="stats-header-title">
          Trusted by <span className="highlight-orange">Thousands</span> Across India
        </h3>
        
        <div className="stats-grid">
          {statsList.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-icon-wrapper">{stat.icon}</div>
              <div className="stat-info">
                <h4>{stat.value}</h4>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
