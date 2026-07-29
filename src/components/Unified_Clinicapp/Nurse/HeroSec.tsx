import { H2, P } from "../../../styles/Typography";
import RoleBreadcrumb from "../../shared/RoleBreadcrumb";

const copyPad = "px-[40px] md:px-[60px] xl:px-[100px]";
const heroNavClearance = "pt-[72px] lg:pt-[80px]";

const HeroSec = () => {
  return (
    <section className={`w-full bg-white overflow-hidden ${heroNavClearance}`}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[380px] lg:min-h-[440px]">
        {/* Left: breadcrumb + copy */}
        <div className="flex flex-col min-w-0 relative z-20">
          <RoleBreadcrumb role="NURSE" paddingClass={copyPad} />

          <div className={`flex flex-1 flex-col justify-center ${copyPad} py-8 lg:py-10 gap-5 max-w-md`}>
            <H2 className="text-[#141414] leading-tight">
              Clinical Efficiency
              <br />
              at Your Fingertips
            </H2>
            <P className="text-[#4a4a4a] leading-relaxed">
              Access unified patient records, document care, and coordinate
              tasks seamlessly from any device to support better outcomes.
            </P>
          </div>
        </div>

        {/* Right: tall image + stat card + square image */}
        <div className="grid grid-cols-[1.15fr_0.85fr] gap-0 min-h-[320px] lg:min-h-full">
          <div className="row-span-2 overflow-hidden bg-gray-100">
            <img
              src="/EHR-PMS/Nurse/img1.webp"
              alt="Nurse ready for patient care"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          <div className="bg-[#f2f2f2] p-5 flex flex-col justify-center">
            <span className="text-4xl lg:text-5xl font-quadran font-medium text-[#141414] mb-1">
              30+
            </span>
            <P className="text-[#141414] text-xs lg:text-sm">
              Integrated Clinical Tools
            </P>
          </div>

          <div className="overflow-hidden bg-gray-100 min-h-[140px]">
            <img
              src="/EHR-PMS/Nurse/img4.webp"
              alt="Compassionate care moment"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSec;
