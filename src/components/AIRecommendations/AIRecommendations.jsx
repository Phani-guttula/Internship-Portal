import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, Check, ShieldAlert, Award, Star } from 'lucide-react';
import { useInternshipStore } from '../../store/internshipStore';
import { InternshipCard } from '../InternshipCard/InternshipCard';

export const AIRecommendations = () => {
  const { internships, openDetailsModal } = useInternshipStore();
  const [selectedSkills, setSelectedSkills] = useState(['React', 'TypeScript', 'Figma']);
  const [matchedListings, setMatchedListings] = useState([]);

  const allAvailableSkills = Array.from(
    new Set(internships.flatMap((item) => item.labels_app_in_card || []))
  ).sort();

  const handleSkillToggle = (skill) => {
    setSelectedSkills(
      selectedSkills.includes(skill)
        ? selectedSkills.filter((s) => s !== skill)
        : [...selectedSkills, skill]
    );
  };

  useEffect(() => {
    if (selectedSkills.length === 0) {
      setMatchedListings([]);
      return;
    }

    const calculated = internships.map((item) => {
      const requiredSkills = item.labels_app_in_card || [];
      if (requiredSkills.length === 0) return { ...item, matchScore: 40 };

      const intersecting = requiredSkills.filter((skill) =>
        selectedSkills.some((sel) => sel.toLowerCase() === skill.toLowerCase())
      );

      const skillsScore = requiredSkills.length > 0 ? (intersecting.length / requiredSkills.length) * 75 : 0;
      const baseFactors = item.is_premium ? 25 : 15;
      const score = Math.round(skillsScore + baseFactors);
      const boundedScore = Math.min(Math.max(score, 20), 99);

      return { ...item, matchScore: boundedScore };
    });

    const sortedMatched = calculated
      .filter((item) => item.matchScore >= 40)
      .sort((a, b) => b.matchScore - a.matchScore);

    setMatchedListings(sortedMatched);
  }, [selectedSkills, internships]);

  return (
    <div style={containerStyle} className="animate-fade-in">
      <div style={heroHeaderStyle}>
        <div style={iconBox}>
          <Brain size={28} color="#ffffff" />
        </div>
        <div>
          <h2 style={dashTitle}>AI-Powered Matchmaker</h2>
          <p style={dashSubtitle}>Select your skills to activate the career match engine. We map your capabilities against hundreds of hiring factors.</p>
        </div>
      </div>

      <div style={skillsBoardCard} className="glass">
        <h3 style={boardTitle}>Select Your Core Competencies</h3>
        <p style={boardSubtitle}>The AI algorithm recalculates career compatibility indices dynamically on every change.</p>
        
        <div style={skillsListGrid}>
          {allAvailableSkills.map((skill) => {
            const isSelected = selectedSkills.includes(skill);
            return (
              <button
                key={skill}
                onClick={() => handleSkillToggle(skill)}
                style={isSelected ? activeSkillPill : skillPill}
              >
                {isSelected && <Check size={12} strokeWidth={3} />}
                <span>{skill}</span>
              </button>
            );
          })}
        </div>

        {selectedSkills.length > 0 && (
          <div style={summaryAlertRow}>
            <Award size={16} style={{ color: 'var(--success)' }} />
            <span>
              Recalculated matchings for <strong>{selectedSkills.length} active skills</strong>. Found <strong>{matchedListings.length} compatible</strong> placements.
            </span>
          </div>
        )}
      </div>

      {selectedSkills.length === 0 ? (
        <div style={emptyOnboardCard} className="glass">
          <ShieldAlert size={40} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
          <h3 style={onboardTitle}>No Skills Selected</h3>
          <p style={onboardSubtitle}>Toggle any skills in the board above. Our match engine will automatically scan requirements and compile tailored postings.</p>
        </div>
      ) : matchedListings.length === 0 ? (
        <div style={emptyOnboardCard} className="glass">
          <ShieldAlert size={40} style={{ color: 'var(--accent)', marginBottom: '16px' }} />
          <h3 style={onboardTitle}>No Matching Internships</h3>
          <p style={onboardSubtitle}>Our match threshold requires at least a 40% compatibility score. Try adding more general technical skill tags to expand the search scope.</p>
        </div>
      ) : (
        <div style={cardsContainer}>
          <h3 style={listingsHeader}>Highly Recommended Placements</h3>
          <div style={gridContainer}>
            {matchedListings.map((item) => (
              <div key={item.id} style={recommendationCardWrapper}>
                <div
                  style={
                    item.matchScore >= 80
                      ? eliteScoreGauge
                      : item.matchScore >= 60
                      ? highScoreGauge
                      : normalScoreGauge
                  }
                  className="animate-pop"
                >
                  <Star size={12} fill="currentColor" />
                  <span>{item.matchScore}% Match</span>
                </div>
                
                <InternshipCard internship={item} />
              </div>
            ))}
          </div>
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

const skillsBoardCard = {
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  padding: '28px',
  backgroundColor: 'var(--bg-secondary)',
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',
  boxShadow: 'var(--shadow-sm)',
};

const boardTitle = {
  fontSize: '1.15rem',
  fontWeight: '700',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-heading)',
};

const boardSubtitle = {
  fontSize: '0.88rem',
  color: 'var(--text-muted)',
};

const skillsListGrid = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
};

const skillPill = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '8px 16px',
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-tertiary)',
  fontSize: '0.85rem',
  fontWeight: '600',
  color: 'var(--text-secondary)',
  cursor: 'pointer',
  transition: 'all var(--transition-fast)',
};

const activeSkillPill = {
  ...skillPill,
  borderColor: 'var(--primary)',
  backgroundColor: 'var(--primary-light)',
  color: 'var(--primary)',
  boxShadow: '0 4px 10px rgba(99, 102, 241, 0.1)',
};

const summaryAlertRow = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  padding: '12px 18px',
  borderRadius: 'var(--radius-md)',
  fontSize: '0.88rem',
  color: 'var(--text-secondary)',
  marginTop: '6px',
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

const cardsContainer = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
};

const listingsHeader = {
  fontSize: '1.2rem',
  fontWeight: '700',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-heading)',
  marginBottom: '4px',
};

const gridContainer = {
  display: 'grid',
  gridTemplateColumns: 'repeat(1, 1fr)',
  gap: '24px',
};

if (!document.getElementById('recs-grid-styles')) {
  const recsStyleEl = document.createElement('style');
  recsStyleEl.id = 'recs-grid-styles';
  recsStyleEl.innerHTML = `
  @media (min-width: 768px) {
    div[style*="gridContainer"] {
      grid-template-columns: repeat(2, 1fr) !important;
    }
  }
  `;
  document.head.appendChild(recsStyleEl);
}

const recommendationCardWrapper = {
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
};

const eliteScoreGauge = {
  position: 'absolute',
  top: '-10px',
  left: '20px',
  padding: '4px 12px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--success)',
  color: '#ffffff',
  fontSize: '0.74rem',
  fontWeight: '700',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  zIndex: 4,
  boxShadow: '0 4px 10px rgba(16, 185, 129, 0.4)',
};

const highScoreGauge = {
  ...eliteScoreGauge,
  backgroundColor: 'var(--primary)',
  boxShadow: '0 4px 10px rgba(99, 102, 241, 0.4)',
};

const normalScoreGauge = {
  ...eliteScoreGauge,
  backgroundColor: 'var(--text-muted)',
  boxShadow: '0 4px 10px rgba(107, 114, 128, 0.4)',
};
