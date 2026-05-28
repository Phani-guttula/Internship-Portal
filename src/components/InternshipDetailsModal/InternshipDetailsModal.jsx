import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, IndianRupee, Briefcase, Bookmark, FileText, CheckCircle2, UploadCloud, ChevronRight, ChevronLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useInternshipStore } from '../../store/internshipStore';
import { getCompanyAvatarProps } from '../InternshipCard/InternshipCard';

export const InternshipDetailsModal = () => {
  const {
    selectedInternship,
    isDetailsModalOpen,
    closeDetailsModal,
    bookmarkedIds,
    toggleBookmark
  } = useInternshipStore();

  const [isApplying, setIsApplying] = useState(false);
  const [applyStep, setApplyStep] = useState(1);
  const [formData, setFormData] = useState({
    name: 'Phani',
    email: 'phani.kumar@example.com',
    phone: '+91 9876543210',
    coverLetter: '',
    resumeName: ''
  });

  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  if (!isDetailsModalOpen || !selectedInternship) return null;

  const isBookmarked = bookmarkedIds.includes(selectedInternship.id);
  const { gradient, letter } = getCompanyAvatarProps(selectedInternship.company_name);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsUploading(true);
      setUploadProgress(0);
      
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            setFormData((prevData) => ({ ...prevData, resumeName: file.name }));
            return 100;
          }
          return prev + 25;
        });
      }, 150);
    }
  };

  const handleNextStep = () => {
    if (applyStep < 4) {
      setApplyStep(applyStep + 1);
      
      if (applyStep === 3) {
        firePremiumConfetti();
      }
    }
  };

  const handlePrevStep = () => {
    if (applyStep > 1) {
      setApplyStep(applyStep - 1);
    }
  };

  const handleResetApplication = () => {
    setIsApplying(false);
    setApplyStep(1);
    setFormData({
      name: 'Phani',
      email: 'phani.kumar@example.com',
      phone: '+91 9876543210',
      coverLetter: '',
      resumeName: ''
    });
  };

  const firePremiumConfetti = () => {
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1100 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  return (
    <AnimatePresence>
      <div style={backdropStyle} className="glass animate-fade-in" onClick={closeDetailsModal}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          style={modalStyle}
          className="glass"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={closeDetailsModal} style={closeBtnStyle} className="btn-icon-only">
            <X size={18} />
          </button>

          {!isApplying ? (
            <div style={contentLayout}>
              <div style={modalHeader}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ ...logoStyle, background: gradient }}>
                    <span style={logoLetterStyle}>{letter}</span>
                  </div>
                  <div>
                    <h2 style={titleStyle}>{selectedInternship.title}</h2>
                    <span style={companyStyle}>{selectedInternship.company_name}</span>
                  </div>
                </div>

                <div style={headerActions}>
                  <button
                    onClick={() => toggleBookmark(selectedInternship.id)}
                    style={isBookmarked ? activeBookmarkStyle : bookmarkStyle}
                    className="btn-icon-only"
                  >
                    <Bookmark size={18} fill={isBookmarked ? "var(--accent)" : "transparent"} />
                  </button>
                  <button onClick={() => setIsApplying(true)} className="btn btn-primary">
                    Apply Now
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div style={divider}></div>

              <div style={metricsBar}>
                <div style={metricItem}>
                  <MapPin size={16} style={iconStyle} />
                  <div>
                    <span style={metricLabel}>Location</span>
                    <span style={metricValue}>{selectedInternship.location_names.join(', ')}</span>
                  </div>
                </div>
                <div style={metricItem}>
                  <Calendar size={16} style={iconStyle} />
                  <div>
                    <span style={metricLabel}>Duration</span>
                    <span style={metricValue}>{selectedInternship.duration}</span>
                  </div>
                </div>
                <div style={metricItem}>
                  <IndianRupee size={16} style={iconStyle} />
                  <div>
                    <span style={metricLabel}>Stipend</span>
                    <span style={metricValue}>
                      {selectedInternship.stipend?.salaryValue1 > 0
                        ? `${selectedInternship.stipend.salary.replace('/month', '')} / month`
                        : 'Unspecified'}
                    </span>
                  </div>
                </div>
                <div style={metricItem}>
                  <Briefcase size={16} style={iconStyle} />
                  <div>
                    <span style={metricLabel}>Job Type</span>
                    <span style={metricValue}>
                      {selectedInternship.work_from_home || selectedInternship.type === 'work_from_home'
                        ? 'Remote / WFH'
                        : 'In Office'}
                    </span>
                  </div>
                </div>
              </div>

              <div style={divider}></div>

              <div style={scrollBody}>
                <div style={detailSection}>
                  <h4 style={sectionHeading}>Role Description</h4>
                  <p style={paragraphText}>{selectedInternship.description}</p>
                </div>

                <div style={detailSection}>
                  <h4 style={sectionHeading}>Key Responsibilities</h4>
                  <ul style={listStyle}>
                    {selectedInternship.responsibilities?.map((item, idx) => (
                      <li key={idx} style={listItemStyle}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div style={detailSection}>
                  <h4 style={sectionHeading}>Candidate Requirements</h4>
                  <ul style={listStyle}>
                    {selectedInternship.requirements?.map((item, idx) => (
                      <li key={idx} style={listItemStyle}>{item}</li>
                    ))}
                  </ul>
                </div>

                {selectedInternship.labels_app_in_card?.length > 0 && (
                  <div style={detailSection}>
                    <h4 style={sectionHeading}>Skills Required</h4>
                    <div style={tagsContainer}>
                      {selectedInternship.labels_app_in_card.map((tag, idx) => (
                        <span key={idx} className="badge badge-indigo">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div style={wizardLayout}>
              <div style={stepIndicatorContainer}>
                {[1, 2, 3, 4].map((stepNum) => (
                  <div key={stepNum} style={{ display: 'flex', alignItems: 'center', flex: stepNum === 4 ? 'none' : 1 }}>
                    <div
                      style={
                        applyStep === stepNum
                          ? activeStepIcon
                          : applyStep > stepNum
                            ? completedStepIcon
                            : inactiveStepIcon
                      }
                    >
                      {applyStep > stepNum ? <CheckCircle2 size={15} /> : stepNum}
                    </div>
                    {stepNum < 4 && (
                      <div
                        style={applyStep > stepNum ? completedStepLine : inactiveStepLine}
                      ></div>
                    )}
                  </div>
                ))}
              </div>

              <div style={wizardBody}>
                {applyStep === 1 && (
                  <div style={stepWrapper} className="animate-fade-in">
                    <h3 style={stepTitle}>Confirm Contact Information</h3>
                    <p style={stepSubtitle}>Please review and verify your contact details so the hiring managers can reach out.</p>
                    
                    <div style={formGroup}>
                      <label style={labelStyle}>Full Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={formInput}
                      />
                    </div>
                    <div style={formGroup}>
                      <label style={labelStyle}>Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={formInput}
                      />
                    </div>
                    <div style={formGroup}>
                      <label style={labelStyle}>Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        style={formInput}
                      />
                    </div>
                  </div>
                )}

                {applyStep === 2 && (
                  <div style={stepWrapper} className="animate-fade-in">
                    <h3 style={stepTitle}>Pitch Cover Letter</h3>
                    <p style={stepSubtitle}>Write a short summary of why your skills make you the perfect match for this internship.</p>
                    
                    <div style={formGroup}>
                      <label style={labelStyle}>Why should we hire you? (150+ characters)</label>
                      <textarea
                        value={formData.coverLetter}
                        onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                        placeholder="Mention your relevant projects, past experience, and interest in this specific profile..."
                        style={formTextarea}
                        rows={6}
                      />
                      <div style={charCounter}>
                        {formData.coverLetter.length} characters
                      </div>
                    </div>
                  </div>
                )}

                {applyStep === 3 && (
                  <div style={stepWrapper} className="animate-fade-in">
                    <h3 style={stepTitle}>Upload Resume</h3>
                    <p style={stepSubtitle}>Attach your current CV or resume. Supports .pdf, .docx format.</p>
                    
                    <div style={uploadZoneStyle}>
                      <UploadCloud size={32} style={{ color: 'var(--primary)', marginBottom: '12px' }} />
                      {isUploading ? (
                        <div style={uploadingContainer}>
                          <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>Uploading...</span>
                          <div style={progressBarBg}>
                            <div style={{ ...progressBarFill, width: `${uploadProgress}%` }}></div>
                          </div>
                        </div>
                      ) : formData.resumeName ? (
                        <div style={uploadedFileWrapper}>
                          <FileText size={18} style={{ color: 'var(--success)' }} />
                          <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{formData.resumeName}</span>
                          <button
                            onClick={() => setFormData({ ...formData, resumeName: '' })}
                            style={removeFileBtn}
                          >
                            Change
                          </button>
                        </div>
                      ) : (
                        <>
                          <p style={{ fontWeight: '550', color: 'var(--text-primary)', marginBottom: '4px' }}>
                            Drag and drop file here, or click to browse
                          </p>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>PDF or DOCX (Max 5MB)</span>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            style={fileInputStyle}
                          />
                        </>
                      )}
                    </div>
                  </div>
                )}

                {applyStep === 4 && (
                  <div style={successWrapper} className="animate-fade-in">
                    <CheckCircle2 size={56} style={{ color: 'var(--success)', marginBottom: '16px' }} />
                    <h3 style={{ ...stepTitle, color: 'var(--text-primary)' }}>Application Submitted!</h3>
                    <p style={{ ...stepSubtitle, maxWidth: '380px', margin: '0 auto 24px auto' }}>
                      Success! Your mock application for the <strong>{selectedInternship.title}</strong> role at <strong>{selectedInternship.company_name}</strong> was submitted.
                    </p>
                    
                    <div style={applicationSummaryBox}>
                      <div style={summaryRow}><span style={summaryLabel}>Applicant:</span> <span style={summaryValue}>{formData.name}</span></div>
                      <div style={summaryRow}><span style={summaryLabel}>Contact Email:</span> <span style={summaryValue}>{formData.email}</span></div>
                      <div style={summaryRow}><span style={summaryLabel}>Attached Resume:</span> <span style={summaryValue}>{formData.resumeName || 'Default Resume.pdf'}</span></div>
                    </div>

                    <button onClick={handleResetApplication} className="btn btn-secondary">
                      Apply to More Internships
                    </button>
                  </div>
                )}
              </div>

              {applyStep < 4 && (
                <div style={wizardFooter}>
                  <button
                    onClick={applyStep === 1 ? handleResetApplication : handlePrevStep}
                    style={backBtnStyle}
                    className="btn btn-secondary"
                  >
                    <ChevronLeft size={16} />
                    {applyStep === 1 ? 'Cancel' : 'Back'}
                  </button>
                  
                  <button
                    onClick={handleNextStep}
                    disabled={
                      (applyStep === 2 && formData.coverLetter.length < 20) ||
                      (applyStep === 3 && !formData.resumeName && !isUploading)
                    }
                    className="btn btn-primary"
                    style={{ opacity: ((applyStep === 2 && formData.coverLetter.length < 20) || (applyStep === 3 && !formData.resumeName)) ? 0.6 : 1 }}
                  >
                    {applyStep === 3 ? 'Submit Application' : 'Continue'}
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const backdropStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  backdropFilter: 'blur(8px)',
  zIndex: 1000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '20px',
};

const modalStyle = {
  width: '100%',
  maxWidth: '720px',
  backgroundColor: 'var(--bg-secondary)',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-color)',
  position: 'relative',
  boxShadow: 'var(--shadow-xl)',
  overflow: 'hidden',
  maxHeight: '90vh',
  display: 'flex',
  flexDirection: 'column',
};

const closeBtnStyle = {
  position: 'absolute',
  top: '20px',
  right: '20px',
  width: '34px',
  height: '34px',
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 10,
};

const contentLayout = {
  padding: '32px',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  overflow: 'hidden',
};

const modalHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '16px',
  paddingRight: '40px',
  flexWrap: 'wrap',
};

const logoStyle = {
  width: '52px',
  height: '52px',
  borderRadius: 'var(--radius-md)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  boxShadow: 'var(--shadow-md)',
};

const logoLetterStyle = {
  fontSize: '1.4rem',
  fontWeight: '700',
  color: '#ffffff',
  fontFamily: 'var(--font-heading)',
};

const titleStyle = {
  fontSize: '1.4rem',
  fontWeight: '800',
  color: 'var(--text-primary)',
  letterSpacing: '-0.4px',
  lineHeight: '1.2',
};

const companyStyle = {
  fontSize: '1rem',
  color: 'var(--text-secondary)',
  fontWeight: '600',
};

const headerActions = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  marginTop: '8px',
};

const bookmarkStyle = {
  width: '38px',
  height: '38px',
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const activeBookmarkStyle = {
  ...bookmarkStyle,
  color: 'var(--accent)',
  backgroundColor: 'var(--accent-light)',
  borderColor: 'var(--accent)',
};

const divider = {
  height: '1px',
  backgroundColor: 'var(--border-color)',
  width: '100%',
};

const metricsBar = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '16px',
};

if (!document.getElementById('modal-metrics-styles')) {
  const modalGridStyle = document.createElement('style');
  modalGridStyle.id = 'modal-metrics-styles';
  modalGridStyle.innerHTML = `
  @media (min-width: 576px) {
    div[style*="metricsBar"] {
      grid-template-columns: repeat(4, 1fr) !important;
    }
  }
  `;
  document.head.appendChild(modalGridStyle);
}

const metricItem = {
  display: 'flex',
  gap: '10px',
  alignItems: 'flex-start',
};

const iconStyle = {
  color: 'var(--primary)',
  flexShrink: 0,
  marginTop: '2px',
};

const metricLabel = {
  display: 'block',
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
  fontWeight: '600',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const metricValue = {
  display: 'block',
  fontSize: '0.88rem',
  color: 'var(--text-primary)',
  fontWeight: '600',
};

const scrollBody = {
  overflowY: 'auto',
  maxHeight: 'calc(90vh - 280px)',
  paddingRight: '6px',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
};

const detailSection = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const sectionHeading = {
  fontSize: '1.05rem',
  fontWeight: '700',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-heading)',
};

const paragraphText = {
  fontSize: '0.94rem',
  lineHeight: '1.7',
  color: 'var(--text-secondary)',
};

const listStyle = {
  paddingLeft: '20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const listItemStyle = {
  fontSize: '0.94rem',
  color: 'var(--text-secondary)',
  lineHeight: '1.6',
};

const tagsContainer = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginTop: '4px',
};

const wizardLayout = {
  padding: '32px',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
};

const stepIndicatorContainer = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  padding: '0 20px',
  marginBottom: '8px',
};

const inactiveStepIcon = {
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  border: '1.5px solid var(--border-color)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.82rem',
  fontWeight: '700',
  color: 'var(--text-muted)',
  backgroundColor: 'var(--bg-tertiary)',
};

const activeStepIcon = {
  ...inactiveStepIcon,
  borderColor: 'var(--primary)',
  color: '#ffffff',
  backgroundColor: 'var(--primary)',
  boxShadow: '0 0 12px rgba(99, 102, 241, 0.4)',
};

const completedStepIcon = {
  ...inactiveStepIcon,
  borderColor: 'var(--success)',
  color: '#ffffff',
  backgroundColor: 'var(--success)',
};

const inactiveStepLine = {
  flex: 1,
  height: '2px',
  backgroundColor: 'var(--border-color)',
  margin: '0 10px',
};

const completedStepLine = {
  ...inactiveStepLine,
  backgroundColor: 'var(--primary)',
};

const wizardBody = {
  minHeight: '280px',
  display: 'flex',
  flexDirection: 'column',
};

const stepWrapper = {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
};

const stepTitle = {
  fontSize: '1.3rem',
  fontWeight: '700',
  color: 'var(--text-primary)',
};

const stepSubtitle = {
  fontSize: '0.9rem',
  color: 'var(--text-secondary)',
  lineHeight: '1.5',
  marginBottom: '8px',
};

const formGroup = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
};

const labelStyle = {
  fontSize: '0.88rem',
  fontWeight: '600',
  color: 'var(--text-primary)',
};

const formInput = {
  height: '42px',
  borderRadius: 'var(--radius-md)',
  border: '1.5px solid var(--border-color)',
  padding: '0 14px',
  fontSize: '0.94rem',
  color: 'var(--text-primary)',
  backgroundColor: 'var(--bg-tertiary)',
  transition: 'border-color var(--transition-fast)',
  outline: 'none',
};

if (!document.getElementById('input-focus-styles')) {
  const focusStyleEl = document.createElement('style');
  focusStyleEl.id = 'input-focus-styles';
  focusStyleEl.innerHTML = `
  input[style*="formInput"]:focus, textarea[style*="formTextarea"]:focus {
    border-color: var(--primary) !important;
  }
  `;
  document.head.appendChild(focusStyleEl);
}

const formTextarea = {
  borderRadius: 'var(--radius-md)',
  border: '1.5px solid var(--border-color)',
  padding: '12px 14px',
  fontSize: '0.94rem',
  color: 'var(--text-primary)',
  backgroundColor: 'var(--bg-tertiary)',
  outline: 'none',
  fontFamily: 'inherit',
  resize: 'none'
};

const charCounter = {
  alignSelf: 'flex-end',
  fontSize: '0.78rem',
  color: 'var(--text-muted)',
};

const uploadZoneStyle = {
  border: '2px dashed var(--border-color)',
  borderRadius: 'var(--radius-lg)',
  padding: '40px 20px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'var(--bg-tertiary)',
  textAlign: 'center',
  cursor: 'pointer',
  position: 'relative',
  transition: 'all var(--transition-fast)',
};

const fileInputStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  opacity: 0,
  cursor: 'pointer',
};

const uploadingContainer = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '8px',
  width: '80%',
};

const progressBarBg = {
  width: '100%',
  height: '6px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--border-color)',
  overflow: 'hidden',
};

const progressBarFill = {
  height: '100%',
  backgroundColor: 'var(--primary)',
  borderRadius: 'var(--radius-full)',
  transition: 'width 0.15s ease-out',
};

const uploadedFileWrapper = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-color)',
  padding: '8px 16px',
  borderRadius: 'var(--radius-md)',
};

const removeFileBtn = {
  fontSize: '0.8rem',
  fontWeight: '600',
  color: 'var(--accent)',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
  marginLeft: '10px',
};

const successWrapper = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: '20px 0',
};

const applicationSummaryBox = {
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  borderRadius: 'var(--radius-md)',
  width: '100%',
  maxWidth: '440px',
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  textAlign: 'left',
  marginBottom: '28px',
};

const summaryRow = {
  display: 'flex',
  fontSize: '0.88rem',
};

const summaryLabel = {
  width: '130px',
  color: 'var(--text-muted)',
  fontWeight: '600',
};

const summaryValue = {
  color: 'var(--text-primary)',
  fontWeight: '550',
  flex: 1,
};

const wizardFooter = {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: 'auto',
  borderTop: '1px solid var(--border-color)',
  paddingTop: '20px',
};

const backBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
};
