import React from 'react';
import { SearchX, RotateCcw } from 'lucide-react';
import { useInternshipStore } from '../../store/internshipStore';

export const EmptyState = () => {
  const clearAllFilters = useInternshipStore((state) => state.clearAllFilters);

  return (
    <div style={containerStyle} className="glass animate-fade-in">
      <div style={iconWrapperStyle}>
        <SearchX size={44} style={iconStyle} />
        <div style={glowStyle}></div>
      </div>
      <h3 style={titleStyle}>No Internships Found</h3>
      <p style={descStyle}>
        We couldn't find any postings matching your search keywords or active filters. Try refining your selections or start fresh.
      </p>
      <button onClick={clearAllFilters} className="btn btn-primary" style={btnStyle}>
        <RotateCcw size={16} />
        Reset All Filters
      </button>
    </div>
  );
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '60px 40px',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-secondary)',
  textAlign: 'center',
  maxWidth: '500px',
  margin: '40px auto',
  boxShadow: 'var(--shadow-lg)',
};

const iconWrapperStyle = {
  position: 'relative',
  width: '90px',
  height: '90px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--primary-light)',
  marginBottom: '24px',
};

const iconStyle = {
  color: 'var(--primary)',
  zIndex: 2,
};

const glowStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '120%',
  height: '120%',
  borderRadius: '50%',
  background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 70%)',
  zIndex: 1,
  animation: 'pulse-glow 2.5s infinite ease-in-out',
};

const titleStyle = {
  fontSize: '1.4rem',
  fontWeight: '600',
  color: 'var(--text-primary)',
  marginBottom: '10px',
};

const descStyle = {
  fontSize: '0.95rem',
  color: 'var(--text-secondary)',
  maxWidth: '380px',
  lineHeight: '1.6',
  marginBottom: '28px',
};

const btnStyle = {
  padding: '11px 22px',
};

if (!document.getElementById('glow-styles')) {
  const glowStyleEl = document.createElement('style');
  glowStyleEl.id = 'glow-styles';
  glowStyleEl.innerHTML = `
  @keyframes pulse-glow {
    0% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.5; }
    50% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.9; }
    100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.5; }
  }
  `;
  document.head.appendChild(glowStyleEl);
}
