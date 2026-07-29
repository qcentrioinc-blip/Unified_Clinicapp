import React from "react";
import { H2, H3, H4, P } from "../../styles/Typography";
import { ctaButtonClass } from "../../styles/ctaButton";

const WhyUnifiedHealth: React.FC = () => {
  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-[1440px] mx-auto px-[40px] md:px-[60px] xl:px-[120px]">
        
        {/* MAIN LAYOUT CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-[315px_396px_345px] gap-x-6 lg:gap-x-18 gap-y-12 items-start">

          {/* LEFT IMAGE */}
          <div className="w-full">
            <img
              src="/EHRIcons/WhyUnified2.webp"
              alt="Why Unified Health"
              className="w-full lg:w-[315px] h-[386px] rounded-[32px] object-cover shadow-sm"
            />
          </div>

          {/* CENTER TEXT AND BUTTON */}
          <div className="flex flex-col justify-start lg:w-[396px] xl:mt-30">
            <H2 className="mb-6 leading-snug text-[#00AA72]">
              Built for Modern Healthcare’s Demands
            </H2>

            <P className="mb-8 leading-relaxed">
              We unify the entire patient and practice journey on one intelligent platform, delivering the simplicity, efficiency, and clarity that today’s providers need to succeed.
            </P>

            <button type="button" className={ctaButtonClass}>
              Learn More
            </button>
          </div>

          {/* RIGHT IMAGE (Spans down across rows on desktop) */}
          <div className="w-full lg:row-span-2">
            <img
              src="/EHRIcons/WhyUnified1.webp"
              alt="Architecture"
              className="w-full lg:w-[345px] h-[500px] lg:h-[615px] rounded-[32px] object-cover shadow-sm"
            />
          </div>

          {/* BOTTOM CORE PROMISE SECTION (Spans Column 1 and Column 2 precisely) */}
          <div className="lg:col-span-2 w-full lg:max-w-[738px] flex flex-col justify-between">
            <div>
              <H3 className="mb-4 text-[#00AA72]">
                Our Core Promise
              </H3>
              
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {/* Feature 1 */}
              <div className="flex flex-col">
                {/* Divider matched to design thickness/width */}
              <div className="mb-6 h-[7px] w-full lg:w-[324.78px] bg-[#00AA72]" />
                <H4 className="mb-2 text-[#00AA72]">
                  Uncompromising Simplicity
                </H4>
                <P className="leading-relaxed">
                  A single, intuitive platform for all clinical, financial, and patient engagement tasks.
                </P>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col">
                {/* Divider matched to design thickness/width */}
              <div className="mb-6 h-[7px] w-full lg:w-[324.78px] bg-[#00AA72]" />
                <H4 className="mb-2 text-[#00AA72]">
                  Unmatched Efficiency
                </H4>
                <P className="leading-relaxed">
                  Automates workflows to speed up documentation, billing, and daily operations.
                </P>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyUnifiedHealth;
