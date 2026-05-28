import React, { useEffect, useState, useRef } from 'react';
import { useInternshipStore } from './store/internshipStore';
import { Navbar } from './components/Navbar/Navbar';
import { SearchBar } from './components/SearchBar/SearchBar';
import { Filters } from './components/Filters/Filters';
import { InternshipCard } from './components/InternshipCard/InternshipCard';
import { InternshipDetailsModal } from './components/InternshipDetailsModal/InternshipDetailsModal';
import { InsightsDashboard } from './components/InsightsDashboard/InsightsDashboard';
import { AIRecommendations } from './components/AIRecommendations/AIRecommendations';
import { SavedInternships } from './components/SavedInternships/SavedInternships';
import { Loader } from './components/Loader/Loader';
import { EmptyState } from './components/EmptyState/EmptyState';
import { ArrowUp, SlidersHorizontal, ChevronLeft, ChevronRight, X, Clock } from 'lucide-react';
import './index.css';

function App() {
  const {
    internships,
    filteredInternships,
    isLoading,
    fetchInternships,
    activeTab,
    theme,
    searchQuery,
    setSearchQuery,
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
    sortBy,
    setSortBy,
    recentlyViewedIds,
    openDetailsModal
  } = useInternshipStore();

  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [showScrollTopBtn, setShowScrollTopBtn] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const initialMount = useRef(true);

  useEffect(() => {
    fetchInternships();
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [fetchInternships, theme]);

  // Sync state filters to and from URL search parameters
  useEffect(() => {
    if (initialMount.current) {
      initialMount.current = false;
      
      const params = new URLSearchParams(window.location.search);
      const query = params.get('q') || '';
      const wfh = params.get('wfh') === 'true';
      const stipend = parseInt(params.get('stipend') || '0', 10);
      const profiles = params.get('profiles') ? params.get('profiles').split(',') : [];
      const locations = params.get('locations') ? params.get('locations').split(',') : [];
      const durations = params.get('durations') ? params.get('durations').split(',').map(Number) : [];
      const sort = params.get('sort') || 'latest';

      if (query) setSearchQuery(query);
      if (wfh) setWfhOnly(true);
      if (stipend > 0) setMinStipend(stipend);
      if (profiles.length > 0) setSelectedProfiles(profiles);
      if (locations.length > 0) setSelectedLocations(locations);
      if (durations.length > 0) setSelectedDurations(durations);
      if (sort !== 'latest') setSortBy(sort);
    } else {
      const params = new URLSearchParams();
      if (searchQuery) params.set('q', searchQuery);
      if (wfhOnly) params.set('wfh', 'true');
      if (minStipend > 0) params.set('stipend', minStipend.toString());
      if (selectedProfiles.length > 0) params.set('profiles', selectedProfiles.join(','));
      if (selectedLocations.length > 0) params.set('locations', selectedLocations.join(','));
      if (selectedDurations.length > 0) params.set('durations', selectedDurations.join(','));
      if (sortBy !== 'latest') params.set('sort', sortBy);

      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.pushState({}, '', params.toString() ? newUrl : window.location.pathname);
    }
  }, [
    searchQuery,
    selectedProfiles,
    selectedLocations,
    selectedDurations,
    minStipend,
    wfhOnly,
    sortBy,
    setSearchQuery,
    setSelectedProfiles,
    setSelectedLocations,
    setSelectedDurations,
    setMinStipend,
    setWfhOnly,
    setSortBy
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedProfiles, selectedLocations, selectedDurations, minStipend, wfhOnly, sortBy]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTopBtn(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(filteredInternships.length / itemsPerPage);
  const paginatedListings = filteredInternships.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      const exploreGrid = document.getElementById('explore-grid');
      if (exploreGrid) {
        exploreGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const dismissProfile = (profile) => {
    setSelectedProfiles(selectedProfiles.filter((p) => p !== profile));
  };

  const dismissLocation = (location) => {
    setSelectedLocations(selectedLocations.filter((l) => l !== location));
  };

  const dismissDuration = (months) => {
    setSelectedDurations(selectedDurations.filter((d) => d !== months));
  };

  const hasActiveFilters =
    selectedProfiles.length > 0 ||
    selectedLocations.length > 0 ||
    selectedDurations.length > 0 ||
    minStipend > 0 ||
    wfhOnly ||
    searchQuery !== '';

  const activeFiltersCount =
    selectedProfiles.length +
    selectedLocations.length +
    selectedDurations.length +
    (minStipend > 0 ? 1 : 0) +
    (wfhOnly ? 1 : 0);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'insights':
        return <InsightsDashboard />;
      case 'recommendations':
        return <AIRecommendations />;
      case 'saved':
        return <SavedInternships />;
      case 'explore':
      default:
        return (
          <div style={exploreContainer}>
            <SearchBar />

            <div id="explore-grid" style={exploreLayoutGrid}>
              <Filters
                isMobileDrawerOpen={isMobileDrawerOpen}
                setIsMobileDrawerOpen={setIsMobileDrawerOpen}
              />

              <div style={listingsColumnStyle}>
                {hasActiveFilters && (
                  <div style={chipsRowStyle} className="glass">
                    <span style={chipsHeaderLabel}>Active Filters:</span>
                    <div style={chipsContainer}>
                      {searchQuery && (
                        <span className="badge badge-indigo" style={chipItemStyle}>
                          Search: "{searchQuery}"
                          <X size={12} style={chipCloseStyle} onClick={() => setSearchQuery('')} />
                        </span>
                      )}
                      {selectedProfiles.map((p) => (
                        <span key={p} className="badge badge-indigo" style={chipItemStyle}>
                          {p}
                          <X size={12} style={chipCloseStyle} onClick={() => dismissProfile(p)} />
                        </span>
                      ))}
                      {selectedLocations.map((l) => (
                        <span key={l} className="badge badge-indigo" style={chipItemStyle}>
                          {l}
                          <X size={12} style={chipCloseStyle} onClick={() => dismissLocation(l)} />
                        </span>
                      ))}
                      {selectedDurations.map((d) => (
                        <span key={d} className="badge badge-indigo" style={chipItemStyle}>
                          {d} Months
                          <X size={12} style={chipCloseStyle} onClick={() => dismissDuration(d)} />
                        </span>
                      ))}
                      {minStipend > 0 && (
                        <span className="badge badge-indigo" style={chipItemStyle}>
                          ₹ {minStipend.toLocaleString()}+
                          <X size={12} style={chipCloseStyle} onClick={() => setMinStipend(0)} />
                        </span>
                      )}
                      {wfhOnly && (
                        <span className="badge badge-indigo" style={chipItemStyle}>
                          WFH Only
                          <X size={12} style={chipCloseStyle} onClick={() => setWfhOnly(false)} />
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div style={contentHeaderRow}>
                  <div style={countLabelStyle}>
                    {isLoading ? (
                      <span>Scanning placement networks...</span>
                    ) : (
                      <span>
                        Found <strong style={{ color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
                          {filteredInternships.length}
                        </strong> internships
                      </span>
                    )}
                  </div>

                  <div style={sortSelectorWrapper}>
                    <span style={sortLabel}>Sort By:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      style={sortSelect}
                      className="glass"
                    >
                      <option value="latest">Latest Postings</option>
                      <option value="stipend_high">Highest Stipend</option>
                      <option value="duration_short">Shortest Duration</option>
                    </select>
                  </div>
                </div>

                {isLoading ? (
                  <Loader />
                ) : filteredInternships.length === 0 ? (
                  <EmptyState />
                ) : (
                  <>
                    <div style={listingsStack}>
                      {paginatedListings.map((item) => (
                        <InternshipCard key={item.id} internship={item} />
                      ))}
                    </div>

                    {totalPages > 1 && (
                      <div style={paginationBar} className="glass">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          style={currentPage === 1 ? disabledPageBtn : pageBtn}
                        >
                          <ChevronLeft size={16} />
                          Prev
                        </button>
                        
                        <div style={pageNumbersWrapper}>
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                            <button
                              key={pNum}
                              onClick={() => handlePageChange(pNum)}
                              style={currentPage === pNum ? activePageNum : pageNumStyle}
                            >
                              {pNum}
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          style={currentPage === totalPages ? disabledPageBtn : pageBtn}
                        >
                          Next
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                  </>
                )}

                {recentlyViewedIds.length > 0 && (
                  <div style={recentSectionWrapper} className="glass">
                    <div style={recentHeader}>
                      <Clock size={16} style={{ color: 'var(--primary)' }} />
                      <h4 style={recentTitle}>Recently Viewed Positions</h4>
                    </div>
                    <div style={recentCarousel}>
                      {recentlyViewedIds.map((rId) => {
                        const matchedItem = internships.find((i) => i.id === rId);
                        if (!matchedItem) return null;
                        
                        return (
                          <div
                            key={rId}
                            onClick={() => openDetailsModal(matchedItem)}
                            style={recentItemCard}
                            className="glass"
                          >
                            <span style={recentItemTitle}>{matchedItem.title}</span>
                            <span style={recentItemCompany}>{matchedItem.company_name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>
            </div>

            <button
              onClick={() => setIsMobileDrawerOpen(true)}
              style={mobileFiltersFab}
              className="btn btn-primary"
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFiltersCount > 0 && (
                <span style={fabBadgeStyle}>{activeFiltersCount}</span>
              )}
            </button>
          </div>
        );
    }
  };

  return (
    <>
      <Navbar />

      {activeTab === 'explore' && (
        <header style={heroSection} className="glass">
          <div className="container" style={heroContainer}>
            <div style={heroLabelBadge} className="badge badge-indigo">
              🎯 Elite Placements Dashboard
            </div>
            <h1 style={heroMainTitle}>
              Unlock Premium <span className="gradient-text">Internships</span>
            </h1>
            <p style={heroSubtext}>
              Explore vetted roles at leading technical startups and SaaS enterprises. Access remote and high-pay stipends instantly.
            </p>
          </div>
        </header>
      )}

      <main className="container" style={{ flex: 1, paddingBottom: '60px', position: 'relative' }}>
        {renderTabContent()}
      </main>

      <InternshipDetailsModal />

      {showScrollTopBtn && (
        <button
          onClick={scrollToTop}
          style={scrollTopFab}
          className="btn-primary"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}

const heroSection = {
  padding: '60px 0',
  textAlign: 'center',
  borderBottom: '1px solid var(--border-color)',
  marginBottom: '40px',
  backgroundColor: 'var(--bg-secondary)',
};

const heroContainer = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '12px',
};

const heroLabelBadge = {
  fontSize: '0.75rem',
  fontWeight: '700',
  padding: '6px 12px',
  boxShadow: 'var(--shadow-sm)',
};

const heroMainTitle = {
  fontSize: '2.8rem',
  fontWeight: '800',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-1.5px',
  lineHeight: '1.15',
  color: 'var(--text-primary)',
  maxWidth: '650px',
  margin: '10px 0',
};

const heroSubtext = {
  fontSize: '1.05rem',
  color: 'var(--text-secondary)',
  maxWidth: '520px',
  lineHeight: '1.6',
};

const exploreContainer = {
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
};

const exploreLayoutGrid = {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '30px',
};

if (!document.getElementById('explore-grid-styles')) {
  const exploreGridStyleEl = document.createElement('style');
  exploreGridStyleEl.id = 'explore-grid-styles';
  exploreGridStyleEl.innerHTML = `
  @media (min-width: 992px) {
    div[style*="exploreLayoutGrid"] {
      grid-template-columns: 300px 1fr !important;
    }
  }
  `;
  document.head.appendChild(exploreGridStyleEl);
}

const listingsColumnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
};

const chipsRowStyle = {
  padding: '16px',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-secondary)',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexWrap: 'wrap',
};

const chipsHeaderLabel = {
  fontSize: '0.85rem',
  fontWeight: '600',
  color: 'var(--text-primary)',
};

const chipsContainer = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
};

const chipItemStyle = {
  fontSize: '0.74rem',
  fontWeight: '600',
  padding: '5px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  textTransform: 'none',
  letterSpacing: 0,
};

const chipCloseStyle = {
  cursor: 'pointer',
  borderRadius: '50%',
  padding: '1px',
};

const contentHeaderRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '16px',
  flexWrap: 'wrap',
};

const countLabelStyle = {
  fontSize: '1rem',
  fontWeight: '550',
  color: 'var(--text-secondary)',
};

const sortSelectorWrapper = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const sortLabel = {
  fontSize: '0.88rem',
  color: 'var(--text-muted)',
  fontWeight: '500',
};

const sortSelect = {
  padding: '8px 14px',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border-color)',
  fontSize: '0.88rem',
  fontWeight: '600',
  color: 'var(--text-primary)',
  backgroundColor: 'var(--bg-secondary)',
  cursor: 'pointer',
  outline: 'none',
};

const listingsStack = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
};

const paginationBar = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 18px',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-secondary)',
  boxShadow: 'var(--shadow-sm)',
  marginTop: '10px',
};

const pageBtn = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '8px 16px',
  borderRadius: 'var(--radius-md)',
  fontSize: '0.88rem',
  fontWeight: '600',
  color: 'var(--text-primary)',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  cursor: 'pointer',
  transition: 'all var(--transition-fast)',
};

const disabledPageBtn = {
  ...pageBtn,
  opacity: 0.5,
  cursor: 'not-allowed',
};

const pageNumbersWrapper = {
  display: 'flex',
  gap: '6px',
};

const pageNumStyle = {
  width: '32px',
  height: '32px',
  borderRadius: 'var(--radius-md)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.88rem',
  fontWeight: '600',
  color: 'var(--text-secondary)',
  backgroundColor: 'transparent',
  border: 'none',
  cursor: 'pointer',
  transition: 'all var(--transition-fast)',
};

const activePageNum = {
  ...pageNumStyle,
  color: '#ffffff',
  backgroundColor: 'var(--primary)',
  boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)',
};

const recentSectionWrapper = {
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  padding: '20px',
  backgroundColor: 'var(--bg-secondary)',
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  boxShadow: 'var(--shadow-sm)',
  marginTop: '20px',
};

const recentHeader = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const recentTitle = {
  fontSize: '0.94rem',
  fontWeight: '700',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-heading)',
};

const recentCarousel = {
  display: 'flex',
  gap: '12px',
  overflowX: 'auto',
  paddingBottom: '4px',
  scrollbarWidth: 'thin',
};

const recentItemCard = {
  flexShrink: 0,
  width: '170px',
  padding: '12px 14px',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-tertiary)',
  cursor: 'pointer',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  transition: 'all var(--transition-fast)',
};

if (!document.getElementById('recent-hover-styles')) {
  const recentHoverStyleEl = document.createElement('style');
  recentHoverStyleEl.id = 'recent-hover-styles';
  recentHoverStyleEl.innerHTML = `
  div[style*="recentItemCard"]:hover {
    border-color: var(--primary) !important;
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow-sm) !important;
  }
  `;
  document.head.appendChild(recentHoverStyleEl);
}

const recentItemTitle = {
  fontSize: '0.84rem',
  fontWeight: '700',
  color: 'var(--text-primary)',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

const recentItemCompany = {
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
  fontWeight: '550',
};

const scrollTopFab = {
  position: 'fixed',
  bottom: '24px',
  right: '24px',
  width: '44px',
  height: '44px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  zIndex: 90,
  transition: 'transform var(--transition-fast), opacity var(--transition-fast)',
  boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
  border: 'none',
};

const mobileFiltersFab = {
  position: 'fixed',
  bottom: '24px',
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '12px 24px',
  borderRadius: 'var(--radius-full)',
  zIndex: 90,
  boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
  fontSize: '0.94rem',
  fontWeight: '600',
};

const fabBadgeStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '16px',
  height: '16px',
  borderRadius: '50%',
  backgroundColor: 'var(--accent)',
  color: '#ffffff',
  fontSize: '0.64rem',
  fontWeight: '700',
};

if (!document.getElementById('mobile-fab-styles')) {
  const fabStyleEl = document.createElement('style');
  fabStyleEl.id = 'mobile-fab-styles';
  fabStyleEl.innerHTML = `
  button[style*="mobileFiltersFab"] {
    display: flex !important;
  }
  @media (min-width: 992px) {
    button[style*="mobileFiltersFab"] {
      display: none !important;
    }
  }
  `;
  document.head.appendChild(fabStyleEl);
}

export default App;
