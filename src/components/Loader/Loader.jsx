import React from 'react';
import '../../index.css';

export const Loader = () => {
  const skeletons = Array(4).fill(0);

  return (
    <div style={containerStyle}>
      {skeletons.map((_, idx) => (
        <div key={idx} style={cardStyle} className="glass card-glow animate-pulse">
          <div style={headerStyle}>
            <div style={leftHeaderStyle}>
              <div style={titleSkeleton}></div>
              <div style={companySkeleton}></div>
            </div>
            <div style={logoSkeleton}></div>
          </div>
          
          <div style={divider}></div>
          
          <div style={metricsStyle}>
            <div style={metricSkeleton}></div>
            <div style={metricSkeleton}></div>
            <div style={metricSkeleton}></div>
          </div>
          
          <div style={divider}></div>
          
          <div style={tagsStyle}>
            <div style={tagSkeleton}></div>
            <div style={tagSkeleton}></div>
            <div style={tagSkeleton}></div>
          </div>
          
          <div style={footerStyle}>
            <div style={postedSkeleton}></div>
            <div style={btnSkeleton}></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  width: '100%',
};

const cardStyle = {
  borderRadius: 'var(--radius-lg)',
  padding: '24px',
  border: '1px solid var(--border-color)',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  position: 'relative',
  overflow: 'hidden',
  backgroundColor: 'var(--bg-secondary)',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '16px',
};

const leftHeaderStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  flex: 1,
};

const titleSkeleton = {
  height: '22px',
  width: '65%',
  backgroundColor: 'var(--border-color)',
  borderRadius: 'var(--radius-sm)',
  animation: 'pulse 1.5s infinite ease-in-out',
};

const companySkeleton = {
  height: '16px',
  width: '40%',
  backgroundColor: 'var(--border-color)',
  borderRadius: 'var(--radius-sm)',
  animation: 'pulse 1.5s infinite ease-in-out',
};

const logoSkeleton = {
  width: '52px',
  height: '52px',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'var(--border-color)',
  animation: 'pulse 1.5s infinite ease-in-out',
};

const divider = {
  height: '1px',
  backgroundColor: 'var(--border-color)',
  width: '100%',
};

const metricsStyle = {
  display: 'flex',
  gap: '24px',
  flexWrap: 'wrap',
};

const metricSkeleton = {
  height: '18px',
  width: '90px',
  backgroundColor: 'var(--border-color)',
  borderRadius: 'var(--radius-sm)',
  animation: 'pulse 1.5s infinite ease-in-out',
};

const tagsStyle = {
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
};

const tagSkeleton = {
  height: '24px',
  width: '70px',
  backgroundColor: 'var(--border-color)',
  borderRadius: 'var(--radius-full)',
  animation: 'pulse 1.5s infinite ease-in-out',
};

const footerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '4px',
};

const postedSkeleton = {
  height: '14px',
  width: '80px',
  backgroundColor: 'var(--border-color)',
  borderRadius: 'var(--radius-sm)',
  animation: 'pulse 1.5s infinite ease-in-out',
};

const btnSkeleton = {
  height: '38px',
  width: '110px',
  backgroundColor: 'var(--border-color)',
  borderRadius: 'var(--radius-md)',
  animation: 'pulse 1.5s infinite ease-in-out',
};

const styleElement = document.createElement('style');
styleElement.innerHTML = `
@keyframes pulse {
  0% { opacity: 0.6; }
  50% { opacity: 0.3; }
  100% { opacity: 0.6; }
}
.animate-pulse {
  animation: pulse 1.8s infinite ease-in-out;
}
`;
document.head.appendChild(styleElement);
