import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Localities({ showSpaces = true, selectedLoc, onLocSelect }) {
  const localList = [
    { name: 'Saket', spaces: '820+ Spaces' },
    { name: 'Vasant Kunj', spaces: '620+ Spaces' },
    { name: 'Dwarka', spaces: '640+ Spaces' },
    { name: 'Pari Chowk', spaces: '560+ Spaces' },
    { name: 'Noida', spaces: '480+ Spaces' },
    { name: 'Ghaziabad', spaces: '920+ Spaces' },
    { name: 'Gurugram', spaces: '450+ Spaces' },
    { name: 'Cyberhub', spaces: '310+ Spaces' }
  ];

  return (
    <section className="coliving-localities-section">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-title">
            Popular Localities in <span className="highlight-orange">Delhi/NCR</span>
          </h2>
          <a href="#all-localities" className="view-more-link" onClick={(e) => { e.preventDefault(); if (onLocSelect) onLocSelect(''); }}>
            <span>Clear selection</span>
          </a>
        </div>

        <div className="localities-grid-list">
          {localList.map((loc, idx) => {
            const isSelected = selectedLoc?.toLowerCase() === loc.name.toLowerCase();
            return (
              <div 
                key={idx} 
                className={`locality-btn-card ${isSelected ? 'active' : ''}`}
                onClick={() => onLocSelect && onLocSelect(isSelected ? '' : loc.name)}
                style={{ 
                  cursor: 'pointer', 
                  border: isSelected ? '2px solid var(--primary, #ff7a00)' : '1px solid #e0e0e0', 
                  backgroundColor: isSelected ? 'rgba(255, 122, 0, 0.08)' : 'white',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                  <h4 style={{ margin: 0, color: isSelected ? 'var(--primary, #ff7a00)' : 'inherit' }}>{loc.name}</h4>
                  {showSpaces && (
                    <span style={{ display: 'block', marginTop: '6px', fontSize: '0.85rem', color: '#666' }}>{loc.spaces}</span>
                  )}
                </div>
              </div>
            );
          })}
          
          {/* Special View All/Reset local card */}
          <div 
            onClick={() => onLocSelect && onLocSelect('')}
            className="locality-btn-card" 
            style={{ 
              borderColor: 'var(--primary, #ff7a00)', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center', 
              alignItems: 'center', 
              backgroundColor: 'rgba(255, 122, 0, 0.02)', 
              cursor: 'pointer',
              borderStyle: 'dashed'
            }}
          >
            <h4 style={{ color: 'var(--primary, #ff7a00)', margin: '0 0 6px 0', fontSize: '1.1rem', fontWeight: 800 }}>Clear Filter</h4>
            <span style={{ color: 'var(--primary, #ff7a00)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 700, fontSize: '0.85rem' }}>
              Show All <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
