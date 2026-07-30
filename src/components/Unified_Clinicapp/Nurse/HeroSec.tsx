import { H1, P } from "../../../styles/Typography";
import { ctaButtonClass } from "../../../styles/ctaButton";
import RoleBreadcrumb from "../../shared/RoleBreadcrumb";

const copyPad = "px-[40px] md:px-[60px] xl:px-[160px]";
const heroNavClearance = "pt-[72px] lg:pt-[80px]";

const VisualBlock = ({
  heightClass,
  cardRowsClass,
}: {
  heightClass: string;
  cardRowsClass: string;
}) => (
  <div
    className={`w-full grid grid-cols-[1fr_0.88fr] items-stretch gap-3 md:gap-4 text-left ${heightClass}`}
  >
    <div className="overflow-hidden h-full">
      <img
        src="/EHR-PMS/Nurse/img1.webp"
        alt="Nurse ready for patient care"
        className="w-full h-full object-cover"
        loading="eager"
      />
    </div>

    <div className={`grid h-full ${cardRowsClass} gap-3 md:gap-4`}>
      <div className="bg-[#f2f2f2] p-4 md:p-5 flex flex-col justify-center">
        <span className="text-3xl md:text-4xl font-quadran font-medium text-[#141414] mb-1">
          30+
        </span>
        <P className="text-[#141414] text-sm">Integrated Clinical Tools</P>
      </div>

      <div className="overflow-hidden min-h-0">
        <img
          src="/EHR-PMS/Nurse/img4.webp"
          alt="Compassionate care moment"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  </div>
);

const HeroSec = () => {
  return (
    <section className={`w-full bg-white overflow-hidden ${heroNavClearance}`}>
      <div className="w-full xl:w-[68%] relative z-30">
        <RoleBreadcrumb role="NURSE" paddingClass={copyPad} />
      </div>

      {/* ===== Stacked layout (mobile only) ===== */}
      <div
        className={`${copyPad} md:hidden pt-6 pb-10 flex flex-col items-center text-center gap-5`}
      >
        <H1 className="text-[#00AA72] leading-tight">
          Clinical Efficiency at Your Fingertips
        </H1>
        <P className="text-[#141414] max-w-md">
          Access unified patient records, document care, and coordinate
          tasks seamlessly from any device to support better outcomes.
        </P>
        <button type="button" className={ctaButtonClass}>
          Get Started
        </button>

        <VisualBlock
          heightClass="h-[300px]"
          cardRowsClass="grid-rows-[100px_1fr]"
        />
      </div>

      {/* ===== Tablet (md–lg): left text, right visuals ===== */}
      <div className={`hidden md:flex xl:hidden ${copyPad} py-8 items-center gap-8`}>
        <div className="w-[42%] flex flex-col justify-center gap-5 shrink-0">
          <H1 className="text-[#00AA72] leading-tight">
            Clinical Efficiency
            <br />
            at Your Fingertips
          </H1>
          <P className="text-[#141414] max-w-md">
            Access unified patient records, document care, and coordinate
            tasks seamlessly from any device to support better outcomes.
          </P>
          <button type="button" className={ctaButtonClass}>
            Get Started
          </button>
        </div>

        <div className="w-[58%] min-w-0">
          <VisualBlock
            heightClass="h-[340px] lg:h-[380px]"
            cardRowsClass="grid-rows-[110px_1fr] lg:grid-rows-[120px_1fr]"
          />
        </div>
      </div>

      {/* ===== XL desktop composition (unchanged) ===== */}
      <div className="relative min-h-[460px] px-[40px] md:px-[60px] xl:px-[160px] hidden xl:block">
        <div className="flex flex-col min-w-0 relative z-20 xl:w-1/2">
          <div className="flex flex-1 flex-col justify-center py-8 xl:py-10 gap-5 max-w-lg min-h-[460px]">
            <H1 className="text-[#00AA72] leading-tight">
              Clinical Efficiency
              <br />
              at Your Fingertips
            </H1>
            <P className="text-[#141414] max-w-md">
              Access unified patient records, document care, and coordinate
              tasks seamlessly from any device to support better outcomes.
            </P>
            <button type="button" className={ctaButtonClass}>
              Get Started
            </button>
          </div>
        </div>

        <div className="absolute top-[-60px] right-[90px] xl:right-[190px] w-[42%] max-w-[560px] grid grid-cols-[1fr_0.88fr] items-stretch gap-4 z-40">
          <div className="overflow-hidden h-[516px]">
            <img
              src="/EHR-PMS/Nurse/img1.webp"
              alt="Nurse ready for patient care"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          <div className="grid h-[516px] grid-rows-[170px_330px] gap-4">
            <div className="bg-[#f2f2f2] p-5 xl:p-6 flex flex-col justify-center h-[170px]">
              <span className="text-4xl xl:text-5xl font-quadran font-medium text-[#141414] mb-1">
                30+
              </span>
              <P className="text-[#141414]">Integrated Clinical Tools</P>
            </div>

            <div className="overflow-hidden h-[330px]">
              <img
                src="/EHR-PMS/Nurse/img4.webp"
                alt="Compassionate care moment"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSec;
