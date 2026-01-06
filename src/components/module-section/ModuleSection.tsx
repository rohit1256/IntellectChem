import React from 'react';
import BackgroundWrapper from '../background-wrapper';
// import './ModuleSection.css';

// Import module icons
import activeIngredientsIcon from '../../assets/images/modules/active-ingredients.png';
import patentsIcon from '../../assets/images/modules/patents.png';
import regulatoryApprovalsIcon from '../../assets/images/modules/regulatory-approvals.png';
import mrlsIcon from '../../assets/images/modules/mrls.png';
import complianceIcon from '../../assets/images/modules/compliance.png';
import marketIntelligenceIcon from '../../assets/images/modules/market-intelligence.png';

// Modules data removed in favor of manual premium layout


const ModuleSection: React.FC = () => {
    return (
        <section className="w-full min-h-screen relative bg-gradient-to-b from-[#0a1f13] to-[#05140b]">
            <BackgroundWrapper className="py-24 px-8 flex items-center justify-center !bg-transparent">
                <div className="max-w-[1200px] w-full mx-auto text-center text-white flex flex-col items-center">
                    <div className="flex flex-col items-center mb-4">
                        <span className="text-[0.8rem] tracking-[2px] text-[#e6c87a] mb-2 opacity-80 uppercase">PREMIUM</span>
                        <h3 className="text-[2rem] font-normal tracking-[1px] text-[#e8f5e9] m-0 font-sans uppercase">MODULES SECTION</h3>
                    </div>

                    <h2 className="font-['Times_New_Roman'] text-[3.5rem] font-normal mb-16 text-[#e8f5e9] max-w-[900px] leading-[1.2] lg:text-[2.8rem] md:text-[2.2rem]">
                        Intelligence Across the Entire AgroChem & BioPest Value Chain
                    </h2>

                    <div className="flex flex-wrap justify-center gap-8 w-full">
                        {/* Manual cards to ensure specific titles match design if needed, 
                            but mapping is cleaner if data is updated. 
                            Let's map but update the data array title's if needed?
                            The user data in Step 164 has "Active Ingredients", "Patents", etc.
                            The Premium design had "Product Profiles", "Core Patents", "Global Approvals".
                            I will update the hardcoded cards loop to match the Premium design text 
                            while using the icons we have.
                        */}
                        <div className="flex-[0_1_calc(33.333%-2rem)] min-w-[280px] max-w-[380px] lg:flex-[0_1_calc(50%-2rem)] md:flex-[0_1_100%] md:max-w-full 
                                        bg-gradient-to-br from-[rgba(20,50,30,0.4)] to-[rgba(10,30,20,0.6)] border border-[#d4af37] rounded-[20px] 
                                        p-10 text-center flex flex-col items-center shadow-[inset_0_0_30px_rgba(0,0,0,0.2)] 
                                        transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(212,175,55,0.1)]">
                            <div className="mb-6 flex items-center justify-center h-[80px]">
                                <img src={activeIngredientsIcon} alt="Product Profiles" className="w-auto h-[70px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
                            </div>
                            <h3 className="font-['Times_New_Roman'] text-[1.8rem] font-normal mb-3 text-[#f0f0f0] tracking-[0.5px]">Product Profiles</h3>
                            <p className="text-[0.95rem] leading-[1.5] text-[#a0bca5] font-sans font-light m-0">Short description short text here</p>
                        </div>

                        <div className="flex-[0_1_calc(33.333%-2rem)] min-w-[280px] max-w-[380px] lg:flex-[0_1_calc(50%-2rem)] md:flex-[0_1_100%] md:max-w-full 
                                        bg-gradient-to-br from-[rgba(20,50,30,0.4)] to-[rgba(10,30,20,0.6)] border border-[#d4af37] rounded-[20px] 
                                        p-10 text-center flex flex-col items-center shadow-[inset_0_0_30px_rgba(0,0,0,0.2)] 
                                        transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(212,175,55,0.1)]">
                            <div className="mb-6 flex items-center justify-center h-[80px]">
                                <img src={patentsIcon} alt="Core Patents" className="w-auto h-[70px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
                            </div>
                            <h3 className="font-['Times_New_Roman'] text-[1.8rem] font-normal mb-3 text-[#f0f0f0] tracking-[0.5px]">Core Patents</h3>
                            <p className="text-[0.95rem] leading-[1.5] text-[#a0bca5] font-sans font-light m-0">Short description short text here</p>
                        </div>

                        <div className="flex-[0_1_calc(33.333%-2rem)] min-w-[280px] max-w-[380px] lg:flex-[0_1_calc(50%-2rem)] md:flex-[0_1_100%] md:max-w-full 
                                        bg-gradient-to-br from-[rgba(20,50,30,0.4)] to-[rgba(10,30,20,0.6)] border border-[#d4af37] rounded-[20px] 
                                        p-10 text-center flex flex-col items-center shadow-[inset_0_0_30px_rgba(0,0,0,0.2)] 
                                        transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(212,175,55,0.1)]">
                            <div className="mb-6 flex items-center justify-center h-[80px]">
                                <img src={regulatoryApprovalsIcon} alt="Global Approvals" className="w-auto h-[70px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
                            </div>
                            <h3 className="font-['Times_New_Roman'] text-[1.8rem] font-normal mb-3 text-[#f0f0f0] tracking-[0.5px]">Global Approvals</h3>
                            <p className="text-[0.95rem] leading-[1.5] text-[#a0bca5] font-sans font-light m-0">Short description short text here</p>
                        </div>

                        <div className="flex-[0_1_calc(33.333%-2rem)] min-w-[280px] max-w-[380px] lg:flex-[0_1_calc(50%-2rem)] md:flex-[0_1_100%] md:max-w-full 
                                        bg-gradient-to-br from-[rgba(20,50,30,0.4)] to-[rgba(10,30,20,0.6)] border border-[#d4af37] rounded-[20px] 
                                        p-10 text-center flex flex-col items-center shadow-[inset_0_0_30px_rgba(0,0,0,0.2)] 
                                        transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(212,175,55,0.1)]">
                            <div className="mb-6 flex items-center justify-center h-[80px]">
                                <img src={mrlsIcon} alt="Global MRLs" className="w-auto h-[70px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
                            </div>
                            <h3 className="font-['Times_New_Roman'] text-[1.8rem] font-normal mb-3 text-[#f0f0f0] tracking-[0.5px]">Global MRLs</h3>
                            <p className="text-[0.95rem] leading-[1.5] text-[#a0bca5] font-sans font-light m-0">Short description short description</p>
                        </div>

                        <div className="flex-[0_1_calc(33.333%-2rem)] min-w-[280px] max-w-[380px] lg:flex-[0_1_calc(50%-2rem)] md:flex-[0_1_100%] md:max-w-full 
                                        bg-gradient-to-br from-[rgba(20,50,30,0.4)] to-[rgba(10,30,20,0.6)] border border-[#d4af37] rounded-[20px] 
                                        p-10 text-center flex flex-col items-center shadow-[inset_0_0_30px_rgba(0,0,0,0.2)] 
                                        transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(212,175,55,0.1)]">
                            <div className="mb-6 flex items-center justify-center h-[80px]">
                                <img src={complianceIcon} alt="Deals & News" className="w-auto h-[70px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
                            </div>
                            <h3 className="font-['Times_New_Roman'] text-[1.8rem] font-normal mb-3 text-[#f0f0f0] tracking-[0.5px]">Deals & News</h3>
                            <p className="text-[0.95rem] leading-[1.5] text-[#a0bca5] font-sans font-light m-0">Short description short description</p>
                        </div>
                    </div>
                </div>
            </BackgroundWrapper>
        </section>
    );
};

export default ModuleSection;
