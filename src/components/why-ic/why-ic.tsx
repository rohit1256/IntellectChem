import React from 'react';
import BackgroundWrapper from '../background-wrapper';
import brainImage from '../../assets/images/brain2.png';

interface FeatureItemProps {
    title: string;
    description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ title, description }) => (
    <div className="flex items-start gap-3 mb-6">
        <div className="flex-shrink-0 mt-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" stroke="#d4af37" strokeWidth="2" fill="none" />
                <path d="M7 12l3 3 7-7" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
        <div>
            <h4 className="text-white font-bold text-[24px] mb-1">{title}</h4>
            <p className="text-[#a9c3b0] font-medium text-[18px]">{description}</p>
        </div>
    </div>
);

const WhyIC: React.FC = () => {
    const leftFeatures = [
        {
            title: 'End-to-End Visibility:',
            description: 'Every insight for every active ingredient — all in one place.',
        },
        {
            title: 'Worldwide Coverage:',
            description: 'Intelligence spanning key regulatory regions and global markets.',
        },
        {
            title: 'Modern, Search-First UI:',
            description: 'Fast, intuitive, and designed for daily decision-making.',
        },
    ];

    const rightFeatures = [
        {
            title: 'Consistent, Structured Data:',
            description: 'Standardized intelligence you can rely on.',
        },
        {
            title: 'Real-Time Monitoring:',
            description: 'Approval shifts, MRL updates, patent moves, and safety alerts, tracked continuously.',
        },
        {
            title: 'Modular Access:',
            description: 'Only pay for the modules you need — scale anytime.',
        },
    ];

    return (
        <section className="relative w-full">
            <BackgroundWrapper className="py-20 px-6">
                <div className="max-w-[1200px] mx-auto">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <p className="text-[11px] tracking-[3px] uppercase bg-gradient-to-r from-[#d4af37] to-[#f3eedb] bg-clip-text text-transparent opacity-80 mb-2">
                            Premium
                        </p>
                        <p className="text-[22px] tracking-[1.5px] uppercase bg-gradient-to-r from-[#e6c87a] via-[#f3eedb] to-[#d4af37] bg-clip-text text-transparent opacity-90 mb-6">
                            WHY INTELLECTCHEM
                        </p>
                        <h2 className="font-['Times_New_Roman'] text-[42px] leading-[1.2] bg-gradient-to-b from-[#f3eedb] via-[#e6d6a8] to-[#d4af37] bg-clip-text text-transparent">
                            Why Teams Choose IntellectChem
                        </h2>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                        {/* Left Column - Features */}
                        <div className="lg:col-span-1">
                            {leftFeatures.map((feature, index) => (
                                <FeatureItem
                                    key={index}
                                    title={feature.title}
                                    description={feature.description}
                                />
                            ))}
                        </div>

                        {/* Center Column - Brain Image */}
                        <div className="lg:col-span-1 flex justify-center items-center">
                            <div className="relative">
                                <img
                                    src={brainImage}
                                    alt="IntellectChem Brain"
                                    className="w-full max-w-[350px] h-auto"
                                    style={{
                                        filter: 'drop-shadow(0 0 30px rgba(212, 175, 55, 0.3))',
                                        mixBlendMode: 'normal',
                                        objectFit: 'contain',
                                        backgroundColor: 'transparent'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Right Column - Features */}
                        <div className="lg:col-span-1">
                            {rightFeatures.map((feature, index) => (
                                <FeatureItem
                                    key={index}
                                    title={feature.title}
                                    description={feature.description}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </BackgroundWrapper>
        </section>
    );
};

export default WhyIC;
