import React from 'react';
import './HeroSection.css';

const HeroSection: React.FC = () => {
    return (
        <section className="hero-section">
            <div className="hero-container">
                <h1 className="hero-title">
                    Global AgroChem & BioPest<br />
                    <span className="hero-title-sub">Intelligence Platform</span>
                </h1>
                <p className="hero-subtitle">
                    Unified intelligence on every active ingredient — profiles,<br />
                    patents, approvals, MRLs, and compliance.
                </p>
                <div className="hero-cta">
                    <button className="btn-primary">
                        Start Exploring <span className="arrow">→</span>
                    </button>
                    <button className="btn-secondary">
                        Request Demo <span className="arrow">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
