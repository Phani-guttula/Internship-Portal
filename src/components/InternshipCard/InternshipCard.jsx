import React from 'react';
import { MapPin, Calendar, IndianRupee, Briefcase, Bookmark, ChevronRight, Zap } from 'lucide-react';
import { useInternshipStore } from '../../store/internshipStore';

export const getCompanyAvatarProps = (name) => {
  if (!name) return { gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)', letter: 'I' };
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const h1 = Math.abs(hash % 360);
  const h2 = (h1 + 40) % 360;
  const gradient = `linear-gradient(135deg, hsl(${h1}, 75%, 60%), hsl(${h2}, 80%, 45%))`;
  const letter = name.charAt(0).toUpperCase();
  
  return { gradient, letter };
};

export const InternshipCard = ({ internship }) => {
  const { bookmarkedIds, toggleBookmark, openDetailsModal } = useInternshipStore();
  const isBookmarked = bookmarkedIds.includes(internship.id);

  const { gradient, letter } = getCompanyAvatarProps(internship.company_name);

  const handleBookmarkClick = (e) => {
    e.stopPropagation();
    toggleBookmark(internship.id);
  };

  return (
    <div
      style={cardStyle}
      onClick={() => openDetailsModal(internship)}
      className="glass card-glow animate-fade-in"
    >
      {internship.is_premium && <div style={premiumStripStyle}></div>}

      <button
        onClick={handleBookmarkClick}
        style={bookmarkBtnStyle}
        aria-label={isBookmarked ? "Remove Bookmark" : "Save Bookmark"}
      >
        <Bookmark
          size={18}
          fill={isBookmarked ? "var(--accent)" : "transparent"}
          color={isBookmarked ? "var(--accent)" : "var(--text-muted)"}
          style={{ transition: 'all var(--transition-fast)' }}
        />
      </button>

      <div style={cardHeader}>
        <div style={headerTextWrapper}>
          <div style={titleRowStyle}>
            <h3 style={titleStyle}>{internship.title}</h3>
            {internship.is_premium && (
              <span style={premiumBadge} className="badge badge-amber">
                <Zap size={10} fill="currentColor" /> Premium
              </span>
            )}
          </div>
          <span style={companyStyle}>{internship.company_name}</span>
        </div>

        <div style={{ ...logoStyle, background: gradient }}>
          <span style={logoLetterStyle}>{letter}</span>
        </div>
      </div>

      <div style={dividerStyle}></div>

      <div style={metricsGrid}>
        <div style={metricItem}>
          <MapPin size={15} style={metricIcon} />
          <span style={metricTextStyle} title={internship.location_names.join(', ')}>
            {internship.location_names[0] || 'Remote'}
          </span>
        </div>
        <div style={metricItem}>
          <Calendar size={15} style={metricIcon} />
          <span style={metricTextStyle}>{internship.duration}</span>
        </div>
        <div style={metricItem}>
          <IndianRupee size={15} style={metricIcon} />
          <span style={metricTextStyle}>
            {internship.stipend?.salaryValue1 > 0
              ? `${internship.stipend.salaryValue1.toLocaleString()} /mo`
              : 'Unspecified'}
          </span>
        </div>
        <div style={metricItem}>
          <Briefcase size={15} style={metricIcon} />
          <span style={metricTextStyle}>
            {internship.work_from_home || internship.type === 'work_from_home'
              ? 'Work from Home'
              : 'In Office'}
          </span>
        </div>
      </div>

      <div style={dividerStyle}></div>

      {internship.labels_app_in_card?.length > 0 && (
        <div style={tagsContainer}>
          {internship.labels_app_in_card.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="badge badge-indigo" style={tagStyle}>
              {tag}
            </span>
          ))}
          {internship.labels_app_in_card.length > 3 && (
            <span className="badge badge-indigo" style={tagStyle}>
              +{internship.labels_app_in_card.length - 3} more
            </span>
          )}
        </div>
      )}

      <div style={cardFooter}>
        <div style={dateWrapper}>
          <span style={dateStyle}>Posted: {internship.posted_on}</span>
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            openDetailsModal(internship);
          }}
          className="btn btn-outline"
          style={btnStyle}
        >
          View Details
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

const cardStyle = {
  position: 'relative',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  padding: '24px',
  backgroundColor: 'var(--bg-secondary)',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  cursor: 'pointer',
  transition: 'all var(--transition-normal)',
  boxShadow: 'var(--shadow-sm)',
};

if (!document.getElementById('card-elevation-styles')) {
  const cardStyleEl = document.createElement('style');
  cardStyleEl.id = 'card-elevation-styles';
  cardStyleEl.innerHTML = `
  div[style*="cardStyle"]:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg) !important;
    border-color: var(--primary) !important;
  }
  
  button[style*="bookmarkBtnStyle"] {
    background-color: transparent;
  }
  button[style*="bookmarkBtnStyle"]:hover {
    transform: scale(1.1);
    background-color: var(--bg-tertiary);
  }
  `;
  document.head.appendChild(cardStyleEl);
}

const premiumStripStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: '4px',
  background: 'linear-gradient(90deg, var(--primary), var(--accent))',
  borderTopLeftRadius: 'var(--radius-lg)',
  borderTopRightRadius: 'var(--radius-lg)',
};

const bookmarkBtnStyle = {
  position: 'absolute',
  top: '20px',
  right: '20px',
  padding: '8px',
  borderRadius: 'var(--radius-sm)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'all var(--transition-fast)',
  border: 'none',
  zIndex: 3,
};

const cardHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '16px',
};

const headerTextWrapper = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  flex: 1,
  paddingRight: '32px',
};

const titleRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  flexWrap: 'wrap',
};

const titleStyle = {
  fontSize: '1.18rem',
  fontWeight: '700',
  color: 'var(--text-primary)',
  letterSpacing: '-0.3px',
};

const premiumBadge = {
  fontSize: '0.62rem',
  fontWeight: '700',
  padding: '3px 8px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
};

const companyStyle = {
  fontSize: '0.92rem',
  fontWeight: '600',
  color: 'var(--text-secondary)',
};

const logoStyle = {
  width: '46px',
  height: '46px',
  borderRadius: 'var(--radius-md)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  boxShadow: 'var(--shadow-sm)',
};

const logoLetterStyle = {
  fontSize: '1.25rem',
  fontWeight: '700',
  color: '#ffffff',
  fontFamily: 'var(--font-heading)',
};

const dividerStyle = {
  height: '1px',
  backgroundColor: 'var(--border-color)',
  width: '100%',
};

const metricsGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '14px',
};

if (!document.getElementById('metrics-grid-styles')) {
  const metricsStyleEl = document.createElement('style');
  metricsStyleEl.id = 'metrics-grid-styles';
  metricsStyleEl.innerHTML = `
  @media (min-width: 576px) {
    div[style*="metricsGrid"] {
      grid-template-columns: repeat(4, 1fr) !important;
    }
  }
  `;
  document.head.appendChild(metricsStyleEl);
}

const metricItem = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const metricIcon = {
  color: 'var(--text-muted)',
  flexShrink: 0,
};

const metricTextStyle = {
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  fontWeight: '550',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

const tagsContainer = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
};

const tagStyle = {
  fontSize: '0.72rem',
  padding: '4px 10px',
  textTransform: 'none',
  letterSpacing: '0',
};

const cardFooter = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '4px',
};

const dateWrapper = {
  display: 'flex',
  alignItems: 'center',
};

const dateStyle = {
  fontSize: '0.82rem',
  color: 'var(--text-muted)',
  fontWeight: '500',
};

const btnStyle = {
  padding: '8px 16px',
  fontSize: '0.85rem',
  borderRadius: 'var(--radius-md)',
};
