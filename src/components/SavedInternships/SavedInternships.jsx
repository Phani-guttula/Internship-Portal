import React from 'react';
import { Bookmark, Trash2, Rocket, BookmarkX } from 'lucide-react';
import { useInternshipStore } from '../../store/internshipStore';
import { InternshipCard } from '../InternshipCard/InternshipCard';

export const SavedInternships = () => {
  const { internships, bookmarkedIds, clearAllBookmarks, setActiveTab } = useInternshipStore();

  const savedListings = internships.filter((item) => bookmarkedIds.includes(item.id));

  return (
    <div style={containerStyle} className="animate-fade-in">
      <div style={heroHeaderStyle}>
        <div style={iconBox}>
          <Bookmark size={26} color="#ffffff" fill="#ffffff" />
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={dashTitle}>Bookmarked Placements</h2>
          <p style={dashSubtitle}>Keep track of your favorite internship listings, review details, and apply whenever you are ready.</p>
        </div>
        {savedListings.length > 0 && (
          <button onClick={clearAllBookmarks} style={clearBtnStyle} className="btn btn-secondary">
            <Trash2 size={16} style={{ color: 'var(--accent)' }} />
            Clear All
          </button>
        )}
      </div>

      {savedListings.length === 0 ? (
        <div style={emptyOnboardCard} className="glass">
          <BookmarkX size={44} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
          <h3 style={onboardTitle}>No Saved Internships</h3>
          <p style={onboardSubtitle}>Your bookmark list is empty. Start exploring our listings database and click the bookmark stars to save placements here.</p>
          <button onClick={() => setActiveTab('explore')} className="btn btn-primary" style={{ marginTop: '20px' }}>
            <Rocket size={16} />
            Explore Internships
          </button>
        </div>
      ) : (
        <div style={gridContainer}>
          {savedListings.map((item) => (
            <InternshipCard key={item.id} internship={item} />
          ))}
        </div>
      )}
    </div>
  );
};

const containerStyle = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  marginTop: '20px',
  marginBottom: '40px',
};

const heroHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  borderBottom: '1px solid var(--border-color)',
  paddingBottom: '20px',
  flexWrap: 'wrap',
};

const iconBox = {
  width: '48px',
  height: '48px',
  borderRadius: 'var(--radius-md)',
  background: 'linear-gradient(135deg, var(--primary), var(--accent))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
};

const dashTitle = {
  fontSize: '1.6rem',
  fontWeight: '800',
  color: 'var(--text-primary)',
  letterSpacing: '-0.5px',
};

const dashSubtitle = {
  fontSize: '0.94rem',
  color: 'var(--text-secondary)',
};

const clearBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '0.88rem',
  padding: '10px 16px',
};

const emptyOnboardCard = {
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  padding: '60px 40px',
  backgroundColor: 'var(--bg-secondary)',
  textAlign: 'center',
  maxWidth: '520px',
  margin: '10px auto',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: 'var(--shadow-md)',
};

const onboardTitle = {
  fontSize: '1.25rem',
  fontWeight: '600',
  color: 'var(--text-primary)',
  marginBottom: '8px',
};

const onboardSubtitle = {
  fontSize: '0.9rem',
  color: 'var(--text-secondary)',
  lineHeight: '1.6',
};

const gridContainer = {
  display: 'grid',
  gridTemplateColumns: 'repeat(1, 1fr)',
  gap: '24px',
};

if (!document.getElementById('saved-grid-styles')) {
  const savedStyleEl = document.createElement('style');
  savedStyleEl.id = 'saved-grid-styles';
  savedStyleEl.innerHTML = `
  @media (min-width: 768px) {
    div[style*="gridContainer"] {
      grid-template-columns: repeat(2, 1fr) !important;
    }
  }
  `;
  document.head.appendChild(savedStyleEl);
}
