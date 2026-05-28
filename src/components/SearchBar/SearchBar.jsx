import React, { useState, useEffect } from 'react';
import { Search, X, Sparkles } from 'lucide-react';
import { useInternshipStore } from '../../store/internshipStore';
import { trendingCategories } from '../../utils/mockData';

export const SearchBar = () => {
  const {
    searchQuery,
    setSearchQuery,
    setWfhOnly,
    setSelectedProfiles,
    setMinStipend,
    setSelectedDurations,
    clearAllFilters
  } = useInternshipStore();

  const [localQuery, setLocalQuery] = useState(searchQuery);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 250);

    return () => clearTimeout(handler);
  }, [localQuery, setSearchQuery]);

  const handleClear = () => {
    setLocalQuery('');
    setSearchQuery('');
  };

  const handleTrendingClick = (category) => {
    clearAllFilters();
    
    if (category.filterType === 'wfh') {
      setWfhOnly(true);
    } else if (category.filterType === 'profile') {
      setSelectedProfiles([category.value]);
    } else if (category.filterType === 'stipend') {
      setMinStipend(category.value);
    } else if (category.filterType === 'duration') {
      setSelectedDurations([category.value]);
    }
  };

  return (
    <div style={searchContainerStyle}>
      <div style={inputWrapperStyle} className="glass">
        <Search size={20} style={searchIconStyle} />
        <input
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder="Search by profile title, skills, tags, or company name..."
          style={inputStyle}
          aria-label="Search internships"
        />
        {localQuery && (
          <button onClick={handleClear} style={clearBtnStyle} aria-label="Clear Search">
            <X size={18} />
          </button>
        )}
        <div style={kbdStyle}>
          <span style={kbdTextStyle}>/</span>
        </div>
      </div>

      <div style={trendingWrapperStyle}>
        <div style={trendingLabelStyle}>
          <Sparkles size={13} style={{ color: 'var(--accent)' }} />
          <span>Trending:</span>
        </div>
        <div style={pillsContainerStyle}>
          {trendingCategories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => handleTrendingClick(cat)}
              style={pillStyle}
              className="badge badge-indigo"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const searchContainerStyle = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  marginBottom: '32px',
};

const inputWrapperStyle = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  padding: '6px 16px',
  boxShadow: 'var(--shadow-md)',
  transition: 'all var(--transition-normal)',
  backgroundColor: 'var(--bg-secondary)',
};

if (!document.getElementById('search-focus-styles')) {
  const searchStyleEl = document.createElement('style');
  searchStyleEl.id = 'search-focus-styles';
  searchStyleEl.innerHTML = `
  div[style*="inputWrapperStyle"]:focus-within {
    border-color: var(--primary) !important;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15) !important;
  }
  `;
  document.head.appendChild(searchStyleEl);
}

const searchIconStyle = {
  color: 'var(--text-muted)',
  marginRight: '12px',
};

const inputStyle = {
  flex: 1,
  height: '42px',
  fontSize: '1rem',
  color: 'var(--text-primary)',
  backgroundColor: 'transparent',
  border: 'none',
  outline: 'none',
};

const clearBtnStyle = {
  color: 'var(--text-muted)',
  padding: '6px',
  borderRadius: 'var(--radius-sm)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'color var(--transition-fast)',
};

const kbdStyle = {
  display: 'none',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  borderRadius: '6px',
  width: '22px',
  height: '22px',
  marginLeft: '12px',
  userSelect: 'none',
};

const kbdTextStyle = {
  fontSize: '0.75rem',
  fontWeight: '600',
  color: 'var(--text-muted)',
};

const trendingWrapperStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  flexWrap: 'wrap',
  fontSize: '0.88rem',
};

const trendingLabelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  fontWeight: '600',
  color: 'var(--text-primary)',
  whiteSpace: 'nowrap',
};

const pillsContainerStyle = {
  display: 'flex',
  gap: '8px',
  overflowX: 'auto',
  paddingBottom: '4px',
  msOverflowStyle: 'none',
  scrollbarWidth: 'none',
  flexWrap: 'wrap',
};

const pillStyle = {
  fontSize: '0.78rem',
  fontWeight: '550',
  padding: '6px 12px',
  border: '1px solid transparent',
  transition: 'all var(--transition-fast)',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};
