import React from 'react';
import BackgroundWrapper from '../background-wrapper';

import activeIngredientsIcon from '../../assets/images/modules/active-ingredients.png';
import patentsIcon from '../../assets/images/modules/patents.png';
import regulatoryApprovalsIcon from '../../assets/images/modules/regulatory-approvals.png';
import mrlsIcon from '../../assets/images/modules/mrls.png';
import complianceIcon from '../../assets/images/modules/compliance.png';

const Card = ({ icon, title, desc }: any) => (
    <div
        className="
      w-[360px] h-[220px]
      rounded-[18px]
      border-2 border-[#d4af37]/80
      bg-gradient-to-br from-[rgba(25,70,45,0.55)] to-[rgba(10,35,22,0.75)]
      shadow-[inset_0_0_40px_rgba(0,0,0,0.35)]
      flex flex-col items-center justify-center
      text-center
      px-8 pb-2
    "
        style={{
            backgroundImage: `
    linear-gradient(135deg, rgba(25,70,45,0.65), rgba(10,35,22,0.85)),
    url('/assets/images/leaf.png')
  `,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right center',
            backgroundSize: '100%',
        }}
    >
        <img
            src={icon}
            alt={title}
            className="h-[90px] mb-0 opacity-90"
            style={{
                mixBlendMode: 'normal',
                objectFit: 'contain',
                backgroundColor: 'transparent'
            }}
        />

        <h3
            className="
    font-['Times_New_Roman']
    text-[36px]
    mb-0
    bg-gradient-to-b
    from-[#f1e6c8]
    via-[#e2cf9a]
    to-[#c9a648]
    bg-clip-text
    text-transparent
    tracking-[0.2px]
  "
        >
            {title}
        </h3>

        <p className="text-[14px] text-[#a9c3b0] leading-relaxed">
            {desc}
        </p>
    </div>
);

const ModuleSection: React.FC = () => {
    return (
        <section className="relative w-full">
            <BackgroundWrapper className="py-28 px-6 !bg-transparent">
                <div className="max-w-[1200px] mx-auto text-center text-white">

                    {/* Top Label */}
                    <div className="mb-3">
                        <p className="
  text-[11px]
  tracking-[3px]
  uppercase
  bg-gradient-to-r
  from-[#d4af37]
  to-[#f3eedb]
  bg-clip-text
  text-transparent
  opacity-80
">
                            Premium
                        </p>
                        <p className="
    text-[22px]
    tracking-[1.5px]
    uppercase
    bg-gradient-to-r
    from-[#e6c87a]
    via-[#f3eedb]
    to-[#d4af37]
    bg-clip-text
    text-transparent
    opacity-90
  ">
                            Modules Section
                        </p>
                    </div>

                    {/* Main Heading */}
                    <h2 className="
    font-['Times_New_Roman']
    text-[52px]
    leading-[1.15]
    max-w-[900px]
    mx-auto
    mb-20
    bg-gradient-to-b
    from-[#f3eedb]
    via-[#e6d6a8]
    to-[#d4af37]
    bg-clip-text
    text-transparent
    drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]
    lg:text-[44px]
    md:text-[36px]
  ">
                        Intelligence Across the Entire AgroChem & BioPest Value Chain
                    </h2>

                    {/* Cards */}
                    <div className="flex flex-col gap-10 items-center">

                        {/* Row 1 */}
                        <div className="flex gap-10 flex-wrap justify-center">
                            <Card
                                icon={activeIngredientsIcon}
                                title="Product Profiles"
                                desc="Short description short text here"
                            />
                            <Card
                                icon={patentsIcon}
                                title="Core Patents"
                                desc="Short description short text here"
                            />
                            <Card
                                icon={regulatoryApprovalsIcon}
                                title="Global Approvals"
                                desc="Short description short text here"
                            />
                        </div>

                        {/* Row 2 */}
                        <div className="flex gap-10 flex-wrap justify-center">
                            <Card
                                icon={mrlsIcon}
                                title="Global MRLs"
                                desc="Short description short description"
                            />
                            <Card
                                icon={complianceIcon}
                                title="Deals & News"
                                desc="Short description short description"
                            />
                        </div>

                    </div>
                </div>
            </BackgroundWrapper>
        </section>
    );
};

export default ModuleSection;
