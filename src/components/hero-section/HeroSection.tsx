import React from 'react';
import './HeroSection.css';

// Import icons
import HeroMolecule1 from '../../assets/images/icons/hero-molecule-1.svg';
import HeroMolecule2 from '../../assets/images/icons/hero-molecule-2.svg';
import HeroMolecule3 from '../../assets/images/icons/hero-molecule-3.svg';
import HeroGraph1 from '../../assets/images/icons/hero-graph-1.svg';
import HeroGraph2 from '../../assets/images/icons/hero-graph-2.svg';

// Import background image
import HeroBg from '../../assets/images/Hero Section BG.png';

interface FloatingIconProps {
    src: string;
    alt: string;
    className: string;
    delay?: string;
}

const FloatingIcon: React.FC<FloatingIconProps> = ({ src, alt, className, delay = '0s' }) => (
    <img
        src={src}
        alt={alt}
        className={className}
        style={{ animationDelay: delay }}
    />
);

const HeroSection: React.FC = () => {
    return (
        <section
            className="relative min-h-screen max-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${HeroBg})` }}
        >
            {/* Floating Icons - Large & Bold */}
            {/* Top Left - Molecule 1 */}
            <FloatingIcon
                src={HeroMolecule1}
                alt=""
                className="absolute top-[10%] left-[5%] w-24 md:w-32 lg:w-40 opacity-50 animate-scale-float pointer-events-none"
                delay="0s"
            />

            {/* Top Right - Graph 1 */}
            <FloatingIcon
                src={HeroGraph1}
                alt=""
                className="absolute top-[8%] right-[8%] w-20 md:w-28 lg:w-36 opacity-40 animate-float-slow pointer-events-none"
                delay="1s"
            />

            {/* Middle Left - Molecule 2 */}
            <FloatingIcon
                src={HeroMolecule2}
                alt=""
                className="absolute top-[35%] left-[3%] w-16 md:w-24 lg:w-28 opacity-45 animate-fade-float pointer-events-none"
                delay="2s"
            />

            {/* Middle Right - Molecule 3 */}
            <FloatingIcon
                src={HeroMolecule3}
                alt=""
                className="absolute top-[40%] right-[2%] w-28 md:w-36 lg:w-44 opacity-35 animate-scale-float-slow pointer-events-none"
                delay="1.5s"
            />

            {/* Bottom Left - Graph 2 */}
            <FloatingIcon
                src={HeroGraph2}
                alt=""
                className="absolute bottom-[15%] left-[8%] w-20 md:w-28 lg:w-32 opacity-40 animate-float-medium pointer-events-none"
                delay="0.5s"
            />

            {/* Bottom Right - Molecule 1 variant */}
            <FloatingIcon
                src={HeroMolecule1}
                alt=""
                className="absolute bottom-[12%] right-[5%] w-16 md:w-24 lg:w-28 opacity-35 animate-fade-float pointer-events-none"
                delay="2.5s"
            />

            {/* Center decorative - small molecule */}
            <FloatingIcon
                src={HeroMolecule2}
                alt=""
                className="absolute top-[20%] left-[25%] w-12 md:w-16 lg:w-20 opacity-25 animate-float-fast pointer-events-none hidden md:block"
                delay="3s"
            />

            {/* Additional decorative icon */}
            <FloatingIcon
                src={HeroGraph1}
                alt=""
                className="absolute bottom-[25%] right-[20%] w-14 md:w-20 lg:w-24 opacity-30 animate-scale-float pointer-events-none hidden lg:block"
                delay="1.8s"
            />

            {/* Main Content */}
            <div className="relative z-10 max-w-[900px] w-full flex flex-col items-center gap-8 px-4 text-center">
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal leading-tight tracking-tight text-[#e8f5e9]">
                    Global AgroChem & BioPest
                    <span className="block">Intelligence Platform</span>
                </h1>

                <p className="font-sans text-base md:text-lg leading-relaxed text-[#c8e6c9] max-w-[700px] font-normal">
                    Unified intelligence on every active ingredient — profiles,
                    <br className="hidden md:block" />
                    patents, approvals, MRLs, and compliance.
                </p>

                <div className="flex flex-col md:flex-row gap-4 md:gap-6 mt-4 w-full max-w-[300px] md:max-w-none md:w-auto">
                    <button className="flex items-center justify-center gap-2 px-8 py-3 text-base font-medium rounded-full cursor-pointer transition-all duration-300 bg-[#1b4d3e] text-white border border-[#2e7d32] shadow-md hover:bg-[#2e7d32] hover:border-[#2e7d32]">
                        Start Exploring <span className="text-xl leading-none">→</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 px-8 py-3 text-base font-medium rounded-full cursor-pointer transition-all duration-300 bg-transparent text-[#dcedc8] border border-[#dcedc8] hover:bg-white/10 hover:border-[#dcedc8]">
                        Request Demo <span className="text-xl leading-none">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
