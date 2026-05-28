import React from 'react';
import { SlidersHorizontal, X, Check, MapPin, Briefcase, Calendar, IndianRupee, Home } from 'lucide-react';
import { useInternshipStore } from '../../store/internshipStore';

export const Filters = ({ isMobileDrawerOpen, setIsMobileDrawerOpen }) => {
  const {
    internships,
    selectedProfiles,
    setSelectedProfiles,
    selectedLocations,
    setSelectedLocations,
    selectedDurations,
    setSelectedDurations,
    minStipend,
    setMinStipend,
    wfhOnly,
    setWfhOnly,
    clearAllFilters
  } = useInternshipStore();

  const uniqueProfiles = Array.from(
    new Set(internships.map((item) => item.profile_name).filter(Boolean))
  ).sort();

  const filterLocations = ['Remote', 'Bangalore', 'Mumbai', 'Pune', 'Gurgaon', 'Hyderabad', 'Chennai'];

  const durationOptions = [
    { label: '2 Months', value: 2 },
    { label: '3 Months', value: 3 },
    { label: '4 Months', value: 4 },
    { label: '6 Months', value: 6 }
  ];

  const handleProfileToggle = (profile) => {
    setSelectedProfiles(
      selectedProfiles.includes(profile)
        ? selectedProfiles.filter((p) => p !== profile)
        : [...selectedProfiles, profile]
    );
  };

  const handleLocationToggle = (location) => {
    setSelectedLocations(
      selectedLocations.includes(location)
        ? selectedLocations.filter((l) => l !== location)
        : [...selectedLocations, location]
    );
  };

  const handleDurationToggle = (months) => {
    setSelectedDurations(
      selectedDurations.includes(months)
        ? selectedDurations.filter((d) => d !== months)
        : [...selectedDurations, months]
    );
  };

  const hasActiveFilters =
    selectedProfiles.length > 0 ||
    selectedLocations.length > 0 ||
    selectedDurations.length > 0 ||
    minStipend > 0 ||
    wfhOnly;

  const renderFilterContent = () => (
    <div style={innerStyle}>
      <div style={filterHeaderStyle}>
        <div style={filterTitleWrapper}>
          <SlidersHorizontal size={18} style={{ color: 'var(--primary)' }} />
          <h3 style={filterTitleStyle}>Filters</h3>
        </div>
        {hasActiveFilters && (
          <button onClick={clearAllFilters} style={clearLinkStyle}>
            Clear All
          </button>
        )}
      </div>

      <div style={dividerStyle}></div>

      <div style={sectionStyle}>
        <div style={sectionLabelStyle}>
          <Briefcase size={15} style={sectionIconStyle} />
          <span>Profile / Role</span>
        </div>
        <div style={optionsContainerStyle}>
          {uniqueProfiles.map((profile) => {
            const isChecked = selectedProfiles.includes(profile);
            return (
              <label key={profile} style={checkboxLabelStyle}>
                <div
                  style={isChecked ? checkboxActiveStyle : checkboxStyle}
                  onClick={() => handleProfileToggle(profile)}
                >
                  {isChecked && <Check size={11} color="#ffffff" strokeWidth={3} />}
                </div>
                <span style={textLabelStyle}>{profile}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div style={dividerStyle}></div>

      <div style={sectionStyle}>
        <div style={sectionLabelStyle}>
          <MapPin size={15} style={sectionIconStyle} />
          <span>Location</span>
        </div>
        <div style={optionsContainerStyle}>
          {filterLocations.map((loc) => {
            const isChecked = selectedLocations.includes(loc);
            return (
              <label key={loc} style={checkboxLabelStyle}>
                <div
                  style={isChecked ? checkboxActiveStyle : checkboxStyle}
                  onClick={() => handleLocationToggle(loc)}
                >
                  {isChecked && <Check size={11} color="#ffffff" strokeWidth={3} />}
                </div>
                <span style={textLabelStyle}>{loc}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div style={dividerStyle}></div>

      <div style={sectionStyle}>
        <div style={sectionLabelStyle}>
          <Calendar size={15} style={sectionIconStyle} />
          <span>Duration</span>
        </div>
        <div style={optionsContainerStyle}>
          {durationOptions.map((opt) => {
            const isChecked = selectedDurations.includes(opt.value);
            return (
              <label key={opt.value} style={checkboxLabelStyle}>
                <div
                  style={isChecked ? checkboxActiveStyle : checkboxStyle}
                  onClick={() => handleDurationToggle(opt.value)}
                >
                  {isChecked && <Check size={11} color="#ffffff" strokeWidth={3} />}
                </div>
                <span style={textLabelStyle}>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div style={dividerStyle}></div>

      <div style={sectionStyle}>
        <div style={sectionLabelStyle}>
          <IndianRupee size={15} style={sectionIconStyle} />
          <span>Min Stipend (monthly)</span>
        </div>
        <div style={sliderWrapperStyle}>
          <input
            type="range"
            min="0"
            max="120000"
            step="10000"
            value={minStipend}
            onChange={(e) => setMinStipend(parseInt(e.target.value, 10))}
            style={rangeStyle}
          />
          <div style={sliderReadoutStyle}>
            <span style={{ fontWeight: '500', color: 'var(--text-muted)' }}>₹ 0</span>
            <span style={{ fontWeight: '700', color: 'var(--primary)' }}>
              {minStipend === 0 ? 'Any Stipend' : `₹ ${minStipend.toLocaleString()}+`}
            </span>
            <span style={{ fontWeight: '500', color: 'var(--text-muted)' }}>₹ 1.2L</span>
          </div>
        </div>
      </div>

      <div style={dividerStyle}></div>

      <div style={sectionStyle}>
        <div style={wfhRowStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Home size={15} style={{ color: 'var(--text-muted)' }} />
            <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>Work From Home Only</span>
          </div>
          <button
            onClick={() => setWfhOnly(!wfhOnly)}
            style={wfhOnly ? switchActiveStyle : switchStyle}
          >
            <div style={wfhOnly ? switchDotActiveStyle : switchDotStyle}></div>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div style={desktopSidebarWrapper} className="glass">
        {renderFilterContent()}
      </div>

      {isMobileDrawerOpen && (
        <div
          style={mobileBackdropStyle}
          onClick={() => setIsMobileDrawerOpen(false)}
          className="animate-fade-in"
        >
          <div
            style={mobileDrawerContentStyle}
            onClick={(e) => e.stopPropagation()}
            className="glass"
          >
            <div style={drawerBarHeader}>
              <div style={dragHandle}></div>
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                style={closeBtnStyle}
                className="btn-icon-only"
              >
                <X size={18} />
              </button>
            </div>
            {renderFilterContent()}
          </div>
        </div>
      )}
    </>
  );
};

const desktopSidebarWrapper = {
  display: 'none',
  width: '300px',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-secondary)',
  alignSelf: 'flex-start',
  position: 'sticky',
  top: '92px',
  maxHeight: 'calc(100vh - 120px)',
  overflowY: 'auto',
  boxShadow: 'var(--shadow-sm)',
};

if (!document.getElementById('filters-responsive-styles')) {
  const filterStyleEl = document.createElement('style');
  filterStyleEl.id = 'filters-responsive-styles';
  filterStyleEl.innerHTML = `
  @media (min-width: 992px) {
    div[style*="desktopSidebarWrapper"] {
      display: block !important;
    }
  }
  
  input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 6px;
    border-radius: var(--radius-full);
    background: var(--bg-tertiary);
    outline: none;
  }
  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--primary);
    cursor: pointer;
    box-shadow: 0 0 10px rgba(99, 102, 241, 0.4);
    transition: transform var(--transition-fast);
  }
  input[type="range"]::-webkit-slider-thumb:hover {
    transform: scale(1.15);
  }
  `;
  document.head.appendChild(filterStyleEl);
}

const innerStyle = {
  padding: '24px',
};

const filterHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '16px',
};

const filterTitleWrapper = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const filterTitleStyle = {
  fontSize: '1.15rem',
  fontWeight: '600',
};

const clearLinkStyle = {
  fontSize: '0.85rem',
  color: 'var(--accent)',
  fontWeight: '600',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
};

const dividerStyle = {
  height: '1px',
  backgroundColor: 'var(--border-color)',
  margin: '18px 0',
};

const sectionStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const sectionLabelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontWeight: '600',
  color: 'var(--text-primary)',
  fontSize: '0.92rem',
};

const sectionIconStyle = {
  color: 'var(--text-muted)',
};

const optionsContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  maxHeight: '160px',
  overflowY: 'auto',
  paddingRight: '4px',
};

const checkboxLabelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  cursor: 'pointer',
  userSelect: 'none',
};

const checkboxStyle = {
  width: '18px',
  height: '18px',
  borderRadius: '4px',
  border: '1.5px solid var(--border-color)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'var(--bg-tertiary)',
  transition: 'all var(--transition-fast)',
};

const checkboxActiveStyle = {
  ...checkboxStyle,
  backgroundColor: 'var(--primary)',
  borderColor: 'var(--primary)',
  boxShadow: '0 0 8px rgba(99, 102, 241, 0.3)',
};

const textLabelStyle = {
  fontSize: '0.88rem',
  color: 'var(--text-secondary)',
  fontWeight: '550',
};

const sliderWrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
};

const rangeStyle = {
  cursor: 'pointer',
};

const sliderReadoutStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.8rem',
};

const wfhRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const switchStyle = {
  width: '38px',
  height: '20px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  position: 'relative',
  cursor: 'pointer',
  transition: 'all var(--transition-normal)',
};

const switchActiveStyle = {
  ...switchStyle,
  backgroundColor: 'var(--primary)',
  borderColor: 'var(--primary)',
};

const switchDotStyle = {
  width: '14px',
  height: '14px',
  borderRadius: '50%',
  backgroundColor: 'var(--text-muted)',
  position: 'absolute',
  top: '2px',
  left: '2px',
  transition: 'all var(--transition-normal)',
};

const switchDotActiveStyle = {
  ...switchDotStyle,
  left: '20px',
  backgroundColor: '#ffffff',
};

const mobileBackdropStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  zIndex: 999,
  display: 'flex',
  alignItems: 'flex-end',
};

const mobileDrawerContentStyle = {
  width: '100%',
  borderTopLeftRadius: 'var(--radius-lg)',
  borderTopRightRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-color)',
  borderBottom: 'none',
  maxHeight: '85vh',
  overflowY: 'auto',
  display: 'flex',
  flexDirection: 'column',
  boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.3)',
};

const drawerBarHeader = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  position: 'relative',
  paddingTop: '12px',
};

const dragHandle = {
  width: '40px',
  height: '4px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--border-color)',
};

const closeBtnStyle = {
  position: 'absolute',
  right: '16px',
  top: '8px',
  width: '32px',
  height: '32px',
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};
