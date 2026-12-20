import React from 'react';
import { Sparkles } from 'lucide-react';

export const WelcomeBanner: React.FC = () => {
  return (
    <section className="welcome-banner" aria-label="CampusConnect Welcome Overview">
      <div className="welcome-banner-main">
        <div className="welcome-eyebrow">
          <Sparkles size={13} aria-hidden="true" />
          <span>Smart College Support Portal</span>
        </div>
        <h2 className="welcome-banner-title">Welcome to CampusConnect Virtual Assistant</h2>
        <p className="welcome-banner-desc">
          Get instant guidance on admissions, academic programs, fee procedures, library services,
          examinations, scholarships, hostel, transportation, and campus facilities.
        </p>
      </div>

      <div className="audience-chips" aria-label="Intended Users">
        <span className="audience-chip">Prospective Students</span>
        <span className="audience-chip">Existing Students</span>
        <span className="audience-chip">Parents &amp; Visitors</span>
      </div>
    </section>
  );
};
