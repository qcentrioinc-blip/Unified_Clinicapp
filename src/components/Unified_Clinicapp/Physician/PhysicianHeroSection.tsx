import { H2, P } from "../../../styles/Typography";
import { ctaButtonClass } from "../../../styles/ctaButton";
import RoleBreadcrumb from "../../shared/RoleBreadcrumb";

const heroNavClearance = "pt-[72px] lg:pt-[80px]";
const copyPad = "px-[40px] md:px-[60px] xl:px-[160px]";

const PhysicianHeroSection = () => {
  return (
    <section className={`relative w-full bg-white ${heroNavClearance}`}>
      {/* Full width on mobile/tablet; desktop width unchanged */}
      <div className="w-full xl:w-[70%] relative z-30">
        <RoleBreadcrumb role="PHYSICIAN" paddingClass={copyPad} />
      </div>

      {/* ===== Stacked layout (mobile only) ===== */}
      <div className={`md:hidden ${copyPad} pt-6 pb-10 flex flex-col items-center text-center gap-5`}>
        <H2 className="text-[#00AA72] uppercase leading-tight">
          Practice Medicine, Not Paperwork.
        </H2>
        <P className="max-w-md text-[#141414]">
          Unified Clinicapp is the physician-friendly EHR that reduces clicks
          and charting time so you can focus on patient care.
        </P>
        <button type="button" className={ctaButtonClass}>
          Get Started
        </button>
        <div className="w-full h-[240px] overflow-hidden">
          <img
            src="/EHRIcons/PhysicianHero1.webp"
            alt="Physicians collaborating in clinic"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </div>

      {/* ===== Tablet (md–lg): left text, right image ===== */}
      <div className={`hidden md:flex xl:hidden ${copyPad} py-8 items-center gap-8`}>
        <div className="w-1/2 flex flex-col justify-center gap-5">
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

        <div className="w-1/2 overflow-hidden rounded-sm self-start">
          <img
            src="/EHRIcons/PhysicianHero1.webp"
            alt="Physicians collaborating in clinic"
            className="w-full h-[280px] object-cover object-top"
            loading="eager"
          />
        </div>
      </div>

      {/* ===== Desktop composition (xl+) — unchanged ===== */}
      <div className="relative min-h-[380px] hidden xl:block">
        <div className="absolute top-[-60px] right-0 xl:right-40 w-[40%] h-[420px] z-40">
          <img
            src="/EHRIcons/PhysicianHero1.webp"
            alt="Physicians collaborating in clinic"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>

        <div className={`relative z-20 ${copyPad} py-8 xl:w-1/2 flex flex-col justify-center gap-5 min-h-[380px]`}>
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
      </div>
    </section>
  );
};

export default PhysicianHeroSection;
