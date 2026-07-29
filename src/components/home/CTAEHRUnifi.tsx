import React from "react";
import { H2, P } from "../../styles/Typography";
import { ctaButtonClass } from "../../styles/ctaButton";

const CTAEHRUnifi: React.FC = () => {
  return (
    <>
      <section className="w-full  overflow-hidden bg-[#00AA72] ">
        <div className="grid grid-cols-1 lg:grid-cols-2  px-[40px] md:px-[60px] xl:px-[160px]">

          {/* Left Content */}
          <div className="flex flex-col justify-center  py-10 xl:py-20 text-white">
            <H2 className="mb-6 max-w-md">
               Ready to Transform Your Practice?
             
            </H2>

            <P className="mb-8 max-w-sm ">
         See how a unified platform simplifies everything for your business. Focus on patient care while we handle the complexity.  
            </P>

            <button type="button" className={ctaButtonClass}>
             Get Demo
            </button>
          </div>

          {/* Right Image */}
          <div className="relative min-h-[420px] lg:min-h-full">
            <img
              src="/EHRIcons/CTAEHR.webp"
              alt="EHR landscape"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

        </div>
      </section>
    </>
  );
};

export default CTAEHRUnifi;
