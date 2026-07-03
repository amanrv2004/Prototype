import React from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Users,
  Sofa,
  ShieldCheck,
  CalendarRange,
  UserCheck,
  Truck,
  Wrench,
} from "lucide-react";
import "./Services.css";

export default function Services() {
  const serviceCards = [
    {
      title: "Find a Rental",
      description: "Discover verified homes, PGs and Coliving Spaces.",
      buttonText: "Browse Rentals",
      link: "/rentals",
      border: "orange",
      icon: <Home size={48} />,
      illustration: (
        <svg viewBox="0 0 240 180" width="100%" height="100%" className="service-vector-svg">
          <defs>
            <linearGradient id="rentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff5ed" />
              <stop offset="100%" stopColor="#ffe3ce" />
            </linearGradient>
          </defs>
          <rect width="240" height="180" rx="16" fill="url(#rentGrad)" />
          {/* House outline */}
          <path d="M70 120 V85 L120 50 L170 85 V120 Z" fill="none" stroke="#ff7a00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M105 120 V95 H135 V120" fill="none" stroke="#ff7a00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="120" cy="70" r="10" fill="none" stroke="#ff7a00" strokeWidth="3" />
          <line x1="50" y1="120" x2="190" y2="120" stroke="#ff7a00" strokeWidth="4" strokeLinecap="round" />
          {/* Cloud */}
          <path d="M50 45 Q40 45 42 35 Q48 25 60 30 Q70 20 80 32 Q90 35 85 45 Z" fill="#ffffff" opacity="0.8" />
        </svg>
      )
    },
    {
      title: "Find a Flatmate",
      description: "Connect with compatible roommates based on lifestyle and budget.",
      buttonText: "Find Flatmates",
      link: "/flatmates",
      border: "orange",
      icon: <Users size={48} />,
      illustration: (
        <svg viewBox="0 0 240 180" width="100%" height="100%" className="service-vector-svg">
          <defs>
            <linearGradient id="flatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
          </defs>
          <rect width="240" height="180" rx="16" fill="url(#flatGrad)" />
          {/* Roommates silhouettes / outline */}
          <circle cx="95" cy="75" r="18" fill="none" stroke="#3b82f6" strokeWidth="4" />
          <path d="M65 120 C65 100 80 95 95 95 C110 95 125 100 125 120" fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
          
          <circle cx="145" cy="85" r="14" fill="none" stroke="#2563eb" strokeWidth="4" />
          <path d="M120 120 C120 105 132 101 145 101 C158 101 170 105 170 120" fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
          
          <line x1="50" y1="120" x2="190" y2="120" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    },
    {
      title: "Rent Furniture",
      description: "Rent furniture and appliances flexibly and affordably.",
      buttonText: "Explore Furniture",
      link: "/furniture",
      border: "orange",
      icon: <Sofa size={48} />,
      illustration: (
        <svg viewBox="0 0 240 180" width="100%" height="100%" className="service-vector-svg">
          <defs>
            <linearGradient id="furnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="240" height="180" rx="16" fill="url(#furnGrad)" />
          {/* Sofa outline */}
          <path d="M60 110 H180 V95 C180 85 170 85 170 85 H70 C70 85 60 85 60 95 Z" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinejoin="round" />
          <path d="M70 85 V65 C70 58 78 50 88 50 H152 C162 50 170 58 170 65 V85" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M60 95 H70 V110 H60 Z" fill="none" stroke="#f59e0b" strokeWidth="4" />
          <path d="M170 95 H180 V110 H170 Z" fill="none" stroke="#f59e0b" strokeWidth="4" />
          <line x1="80" y1="110" x2="80" y2="120" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          <line x1="160" y1="110" x2="160" y2="120" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    },
  ];

  const highlights = [
    {
      icon: <ShieldCheck size={28} />,
      title: "Verified Listings",
      subtitle: "Trusted & Safe",
    },
    {
      icon: <CalendarRange size={28} />,
      title: "Flexible Rentals",
      subtitle: "Pay Monthly",
    },
    {
      icon: <UserCheck size={28} />,
      title: "Verified Flatmate",
      subtitle: "Safe & Secure",
    },
    {
      icon: <Truck size={28} />,
      title: "Free Delivery",
      subtitle: "On-Time Setup",
    },
    {
      icon: <Wrench size={28} />,
      title: "Free Maintenance",
      subtitle: "Hassle-Free",
    },
  ];

  return (
    <section className="services-section">
      <div className="container">
        <div className="services-grid">
          {serviceCards.map((card, index) => (
            <div
              key={index}
              className={`service-card border-${card.border}`}
            >
              {/* Floating Icon */}
              <div className={`service-icon icon-${card.border}`}>
                {card.icon}
              </div>

              {/* Content */}
              <div className="service-card-content">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>

              {/* Illustration (Vector Inline SVG) */}
              <div className="service-card-image-wrapper">
                <div className="service-card-vector-placeholder">
                  {card.illustration}
                </div>
              </div>

              {/* Button */}
              <div className="service-card-footer">
                <Link
                  to={card.link}
                  className={`service-btn btn-${card.border}`}
                >
                  {card.buttonText}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="highlights-row">
          {highlights.map((item, index) => (
            <div className="highlight-item" key={index}>
              <div className="highlight-icon">
                {item.icon}
              </div>

              <div className="highlight-content">
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}