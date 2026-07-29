import { H2, P } from "../../../styles/Typography";
import { ctaButtonClass } from "../../../styles/ctaButton";
import RoleBreadcrumb from "../../shared/RoleBreadcrumb";

const heroNavClearance = "pt-[72px] lg:pt-[80px]";
const copyPad = "px-[40px] md:px-[60px] xl:px-[160px]";

const PhysicianHeroSection = () => {
  return (
    <section className={`relative w-full bg-white ${heroNavClearance}`}>
      {/* Breadcrumb — in normal flow, 70% wide on desktop, fully clickable */}
      <div className="w-full lg:w-[70%] relative z-30">
        <RoleBreadcrumb role="PHYSICIAN" paddingClass={copyPad} />
      </div>

      {/* Body: copy + image */}
      <div className="relative min-h-[380px]">
        {/* Image — absolute, overlaps upward behind breadcrumb area */}
        <div className="absolute top-[-60px] right-0 lg:right-40 w-[40%] h-[420px] hidden lg:block z-40">
          <img
            src="/EHRIcons/PhysicianHero1.webp"
            alt="Physicians collaborating in clinic"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>

        {/* Left copy */}
        <div className={`relative z-20 ${copyPad} py-8 lg:w-1/2 flex flex-col justify-center gap-5 min-h-[380px]`}>
          <H2 className="text-[#00AA72] uppercase leading-tight">
            Practice Medicine,
            <br />
            Not Paperwork.
          </H2>

          <P className="max-w-md text-[#141414]">
            Unified Clinicapp is the physician-friendly EHR that reduces clicks
            and charting time so you can focus on patient care.
          </P>

          <button type="button" className={ctaButtonClass}>
            Get Started
          </button>
        </div>

        {/* Mobile image */}
        <div className="lg:hidden w-full h-[220px] relative">
          <img
            src="/EHRIcons/PhysicianHero1.webp"
            alt="Physicians collaborating in clinic"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
};

export default PhysicianHeroSection;
