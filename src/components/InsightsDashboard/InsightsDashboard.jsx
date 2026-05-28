import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Home, Award, Globe } from 'lucide-react';
import { useInternshipStore } from '../../store/internshipStore';

export const InsightsDashboard = () => {
  const { internships } = useInternshipStore();

  const totalCount = internships.length;
  
  const stipendItems = internships.filter((item) => item.stipend?.salaryValue1 > 0);
  const avgStipend = stipendItems.length > 0 
    ? Math.round(stipendItems.reduce((acc, curr) => acc + curr.stipend.salaryValue1, 0) / stipendItems.length)
    : 0;

  const wfhCount = internships.filter((item) => item.work_from_home || item.type === 'work_from_home').length;
  const wfhPercent = totalCount > 0 ? Math.round((wfhCount / totalCount) * 100) : 0;

  const highestPaying = stipendItems.length > 0
    ? [...stipendItems].sort((a, b) => b.stipend.salaryValue1 - a.stipend.salaryValue1)[0]
    : null;

  const profileDistribution = internships.reduce((acc, curr) => {
    const pName = curr.profile_name || 'Other';
    acc[pName] = (acc[pName] || 0) + 1;
    return acc;
  }, {});

  const sortedProfiles = Object.entries(profileDistribution)
    .map(([name, count]) => ({ name, count, percent: Math.round((count / totalCount) * 100) }))
    .sort((a, b) => b.count - a.count);

  const locationDistribution = internships.reduce((acc, curr) => {
    const loc = curr.work_from_home || curr.type === 'work_from_home' ? 'Remote' : (curr.location_names[0]?.split(' ')[0] || 'Remote');
    acc[loc] = (acc[loc] || 0) + 1;
    return acc;
  }, {});

  const sortedLocations = Object.entries(locationDistribution)
    .map(([name, count]) => ({ name, count, percent: Math.round((count / totalCount) * 100) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const highStipendCount = internships.filter((item) => item.stipend?.salaryValue1 >= 80000).length;
  const midStipendCount = internships.filter((item) => item.stipend?.salaryValue1 >= 40000 && item.stipend?.salaryValue1 < 80000).length;
  const lowStipendCount = internships.filter((item) => !item.stipend?.salaryValue1 || item.stipend?.salaryValue1 < 40000).length;

  const cohorts = [
    { label: 'Elite Tier (₹80,000+)', count: highStipendCount, color: 'var(--accent)', percent: Math.round((highStipendCount / totalCount) * 100) },
    { label: 'Growth Tier (₹40,000 - ₹80,000)', count: midStipendCount, color: 'var(--primary)', percent: Math.round((midStipendCount / totalCount) * 100) },
    { label: 'Standard Tier (< ₹40,000)', count: lowStipendCount, color: 'var(--text-muted)', percent: Math.round((lowStipendCount / totalCount) * 100) }
  ];

  return (
    <div style={dashboardContainer} className="animate-fade-in">
      <div style={heroHeaderStyle}>
        <BarChart3 size={28} style={{ color: 'var(--primary)' }} />
        <div>
          <h2 style={dashTitle}>Internship Insights</h2>
          <p style={dashSubtitle}>Real-time visual market analytics derived dynamically from current active openings.</p>
        </div>
      </div>

      <div style={kpiGrid}>
        <div style={kpiCard} className="glass card-glow">
          <TrendingUp size={22} style={{ color: 'var(--primary)' }} />
          <div style={kpiInfo}>
            <span style={kpiLabel}>Total Pool Size</span>
            <h3 style={kpiValue}>{totalCount} Positions</h3>
          </div>
        </div>
        <div style={kpiCard} className="glass card-glow">
          <DollarSign size={22} style={{ color: 'var(--success)' }} />
          <div style={kpiInfo}>
            <span style={kpiLabel}>Average Stipend</span>
            <h3 style={kpiValue}>₹ {avgStipend.toLocaleString()}/mo</h3>
          </div>
        </div>
        <div style={kpiCard} className="glass card-glow">
          <Home size={22} style={{ color: 'var(--accent)' }} />
          <div style={kpiInfo}>
            <span style={kpiLabel}>Remote / WFH Ratio</span>
            <h3 style={kpiValue}>{wfhPercent}% Remote</h3>
          </div>
        </div>
        <div style={kpiCard} className="glass card-glow">
          <Award size={22} style={{ color: 'var(--warning)' }} />
          <div style={kpiInfo}>
            <span style={kpiLabel}>Highest Offered</span>
            <h3 style={{ ...kpiValue, fontSize: '1.05rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={highestPaying ? `${highestPaying.title} at ${highestPaying.company_name}` : ''}>
              {highestPaying ? `₹ ${highestPaying.stipend.salaryValue1.toLocaleString()} (${highestPaying.company_name})` : 'Unspecified'}
            </h3>
          </div>
        </div>
      </div>

      <div style={splitsGrid}>
        <div style={chartCard} className="glass">
          <h3 style={chartTitle}>Category Distribution</h3>
          <div style={chartList}>
            {sortedProfiles.map((prof) => (
              <div key={prof.name} style={chartRow}>
                <div style={chartLabelRow}>
                  <span style={chartLabelText}>{prof.name}</span>
                  <span style={chartPercentText}>{prof.count} ({prof.percent}%)</span>
                </div>
                <div style={progressBarBg}>
                  <div style={{ ...progressBarFill, width: `${prof.percent}%`, background: 'var(--primary)' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={rightColumnStyle}>
          <div style={chartCard} className="glass">
            <h3 style={chartTitle}>Top Recruiting Hubs</h3>
            <div style={chartList}>
              {sortedLocations.map((loc) => (
                <div key={loc.name} style={chartRow}>
                  <div style={chartLabelRow}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Globe size={13} style={{ color: 'var(--text-muted)' }} />
                      <span style={chartLabelText}>{loc.name}</span>
                    </div>
                    <span style={chartPercentText}>{loc.count} ({loc.percent}%)</span>
                  </div>
                  <div style={progressBarBg}>
                    <div style={{ ...progressBarFill, width: `${loc.percent}%`, background: 'var(--accent)' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={chartCard} className="glass">
            <h3 style={chartTitle}>Wage Distribution Split</h3>
            <div style={chartList}>
              {cohorts.map((cohort, idx) => (
                <div key={idx} style={chartRow}>
                  <div style={chartLabelRow}>
                    <span style={chartLabelText}>{cohort.label}</span>
                    <span style={chartPercentText}>{cohort.count} ({cohort.percent}%)</span>
                  </div>
                  <div style={progressBarBg}>
                    <div style={{ ...progressBarFill, width: `${cohort.percent}%`, background: cohort.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const dashboardContainer = {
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

const kpiGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(1, 1fr)',
  gap: '20px',
};

if (!document.getElementById('dash-grid-styles')) {
  const dashStyleEl = document.createElement('style');
  dashStyleEl.id = 'dash-grid-styles';
  dashStyleEl.innerHTML = `
  @media (min-width: 576px) {
    div[style*="kpiGrid"] {
      grid-template-columns: repeat(2, 1fr) !important;
    }
  }
  @media (min-width: 992px) {
    div[style*="kpiGrid"] {
      grid-template-columns: repeat(4, 1fr) !important;
    }
    div[style*="splitsGrid"] {
      grid-template-columns: 1.1fr 0.9fr !important;
    }
  }
  `;
  document.head.appendChild(dashStyleEl);
}

const kpiCard = {
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  padding: '24px',
  backgroundColor: 'var(--bg-secondary)',
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  boxShadow: 'var(--shadow-sm)',
};

const kpiInfo = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  overflow: 'hidden',
};

const kpiLabel = {
  fontSize: '0.78rem',
  fontWeight: '600',
  color: 'var(--text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const kpiValue = {
  fontSize: '1.25rem',
  fontWeight: '800',
  color: 'var(--text-primary)',
};

const splitsGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(1, 1fr)',
  gap: '24px',
};

const chartCard = {
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  padding: '28px',
  backgroundColor: 'var(--bg-secondary)',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  boxShadow: 'var(--shadow-sm)',
};

const chartTitle = {
  fontSize: '1.12rem',
  fontWeight: '700',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-heading)',
};

const chartList = {
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',
};

const chartRow = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
};

const chartLabelRow = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.88rem',
};

const chartLabelText = {
  fontWeight: '600',
  color: 'var(--text-primary)',
};

const chartPercentText = {
  color: 'var(--text-muted)',
  fontWeight: '550',
};

const progressBarBg = {
  width: '100%',
  height: '8px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--bg-tertiary)',
  overflow: 'hidden',
};

const progressBarFill = {
  height: '100%',
  borderRadius: 'var(--radius-full)',
  transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
};

const rightColumnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
};
