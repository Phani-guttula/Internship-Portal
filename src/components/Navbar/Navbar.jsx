import React, { useState } from 'react';
import { Rocket, Bookmark, BarChart3, Sparkles, Sun, Moon, Menu, X } from 'lucide-react';
import { useInternshipStore } from '../../store/internshipStore';
import '../../index.css';

export const Navbar = () => {
  const {
    activeTab,
    setActiveTab,
    bookmarkedIds,
    theme,
    toggleTheme
  } = useInternshipStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'explore', label: 'Explore', icon: Rocket },
    { id: 'saved', label: 'Saved', icon: Bookmark, badge: bookmarkedIds.length },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
    { id: 'recommendations', label: 'AI Match', icon: Sparkles }
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <nav style={navStyle} className="glass">
      <div style={containerStyle} className="container">
        <div style={logoWrapperStyle} onClick={() => handleTabClick('explore')}>
          <div style={logoIconStyle}>
            <Rocket size={22} color="#ffffff" style={{ transform: 'rotate(45deg)' }} />
          </div>
          <span style={brandTextStyle}>
            Intern<span className="gradient-text" style={{ fontWeight: '800' }}>shala</span>
          </span>
        </div>

        <div style={desktopLinksStyle}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                style={isActive ? activeLinkStyle : linkStyle}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span style={badgeStyle} className="animate-pop">{item.badge}</span>
                )}
              </button>
            );
          })}
        </div>

        <div style={rightActionsStyle}>
          <button
            onClick={toggleTheme}
            style={themeBtnStyle}
            aria-label="Toggle Theme"
            className="btn-icon-only"
          >
            {theme === 'dark' ? (
              <Sun size={19} className="theme-icon-sun" />
            ) : (
              <Moon size={19} className="theme-icon-moon" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={mobileMenuBtnStyle}
            className="btn-icon-only"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div style={mobileDropdownStyle} className="glass animate-fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                style={isActive ? mobileActiveLinkStyle : mobileLinkStyle}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span style={badgeStyle}>{item.badge}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};

const navStyle = {
  position: 'sticky',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 100,
  borderBottom: '1px solid var(--border-color)',
  transition: 'all var(--transition-normal)',
  backgroundColor: 'var(--glass-bg)',
};

const containerStyle = {
  height: '72px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
};

const logoWrapperStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  cursor: 'pointer',
  userSelect: 'none',
};

const logoIconStyle = {
  width: '36px',
  height: '36px',
  borderRadius: 'var(--radius-md)',
  background: 'linear-gradient(135deg, var(--primary), var(--accent))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)',
};

const brandTextStyle = {
  fontSize: '1.35rem',
  fontWeight: '700',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.5px',
  color: 'var(--text-primary)',
};

const desktopLinksStyle = {
  display: 'none',
  alignItems: 'center',
  gap: '8px',
};

if (!document.getElementById('nav-media-styles')) {
  const navStyleEl = document.createElement('style');
  navStyleEl.id = 'nav-media-styles';
  navStyleEl.innerHTML = `
  @media (min-width: 768px) {
    div[style*="display: none"][style*="desktopLinksStyle"] {
      display: flex !important;
    }
    button[style*="mobileMenuBtnStyle"] {
      display: none !important;
    }
  }
  
  @keyframes pop {
    0% { transform: scale(0.8); }
    50% { transform: scale(1.2); }
    100% { transform: scale(1); }
  }
  .animate-pop {
    animation: pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }
  
  .theme-icon-sun {
    color: #eab308;
    transform: rotate(0deg);
    transition: transform var(--transition-slow);
  }
  .theme-icon-moon {
    color: #818cf8;
    transform: rotate(0deg);
    transition: transform var(--transition-slow);
  }
  button:hover .theme-icon-sun {
    transform: rotate(45deg);
  }
  button:hover .theme-icon-moon {
    transform: rotate(-15deg);
  }
  `;
  document.head.appendChild(navStyleEl);
}

const linkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 16px',
  borderRadius: 'var(--radius-md)',
  fontSize: '0.92rem',
  fontWeight: '550',
  color: 'var(--text-secondary)',
  transition: 'all var(--transition-fast)',
};

const activeLinkStyle = {
  ...linkStyle,
  color: 'var(--primary)',
  backgroundColor: 'var(--primary-light)',
};

const badgeStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '18px',
  height: '18px',
  padding: '0 5px',
  fontSize: '0.68rem',
  fontWeight: '700',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--accent)',
  color: '#ffffff',
};

const rightActionsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
};

const themeBtnStyle = {
  width: '38px',
  height: '38px',
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const mobileMenuBtnStyle = {
  display: 'flex',
  width: '38px',
  height: '38px',
  padding: 0,
  alignItems: 'center',
  justifyContent: 'center',
};

const mobileDropdownStyle = {
  position: 'absolute',
  top: '72px',
  left: 0,
  right: 0,
  padding: '12px 20px',
  borderBottom: '1px solid var(--border-color)',
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  backgroundColor: 'var(--glass-bg)',
};

const mobileLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 16px',
  borderRadius: 'var(--radius-md)',
  fontSize: '1rem',
  fontWeight: '500',
  color: 'var(--text-secondary)',
  width: '100%',
  textAlign: 'left',
};

const mobileActiveLinkStyle = {
  ...mobileLinkStyle,
  color: 'var(--primary)',
  backgroundColor: 'var(--primary-light)',
};
