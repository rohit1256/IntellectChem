import React from 'react';
import BackgroundWrapper from '../background-wrapper';
import './ModuleSection.css';

const modules = [
    {
        title: 'Active Ingredients',
        description: 'Comprehensive data on chemical properties, usage, and safety profiles.',
        icon: '🧪'
    },
    {
        title: 'Patents',
        description: 'Global patent landscape tracking and expiration analysis.',
        icon: '📜'
    },
    {
        title: 'Regulatory Approvals',
        description: 'Real-time updates on registrations and regulatory status worldwide.',
        icon: '✅'
    },
    {
        title: 'MRLs',
        description: 'Maximum Residue Limits compliance data for global markets.',
        icon: '📊'
    },
    {
        title: 'Compliance',
        description: 'Safety data sheets and regulatory compliance documentation.',
        icon: '🛡️'
    },
    {
        title: 'Market Intelligence',
        description: 'Insights into market trends, competitor analysis, and forecasting.',
        icon: '📈'
    }
];

const ModuleSection: React.FC = () => {
    return (
        <section className="module-section">
            <BackgroundWrapper className="module-bg-wrapper">
                <div className="module-container">
                    <h2 className="module-heading">Core Modules</h2>
                    <p className="module-subheading">Everything you need for agrochemical intelligence in one place.</p>

                    <div className="module-grid">
                        {modules.map((mod, index) => (
                            <div key={index} className="module-card">
                                <div className="module-icon">{mod.icon}</div>
                                <h3 className="module-title">{mod.title}</h3>
                                <p className="module-desc">{mod.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </BackgroundWrapper>
        </section>
    );
};

export default ModuleSection;
