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
  <div className={`w-full grid grid-cols-[0.88fr_1fr] items-stretch gap-0 ${heightClass}`}>
    <div className={`grid ${cardRowsClass} gap-0 text-left h-full`}>
      <div className="bg-[#e0fcf4] p-4 md:p-5 flex flex-col justify-end relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-100 pointer-events-none"
          style={{
            backgroundImage: "url('/EHR-PMS/InsuranceCoordinator/img1.png')",
            backgroundSize: "cover",
          }}
        />
        <div className="relative z-10">
          <div className="mb-2 text-2xl md:text-3xl text-[#00AA72] font-light">⟶</div>
          <P className="text-[#141414] text-sm md:text-base max-w-[200px]">
            Submit clean claims, track every status, and resolve denials faster. Start Today.
          </P>
        </div>
      </div>

      <div className="bg-[#f0f0f0] p-4 md:p-5 flex flex-col justify-center">
        <H1 className="mb-1 text-black text-3xl md:text-4xl">99%</H1>
        <P className="text-[#141414] text-sm">Claim Submission Accuracy Rate</P>
      </div>
    </div>

    <div className="overflow-hidden h-full">
      <img
        src="/EHR-PMS/InsuranceCoordinator/img2.png"
        alt="Insurance coordination team"
        className="w-full h-full object-cover"
        loading="eager"
      />
    </div>
  </div>
);

const HeroSec = () => {
  return (
    <section className={`w-full bg-white overflow-hidden ${heroNavClearance}`}>
      {/* Full width on mobile/tablet; desktop width unchanged */}
      <div className="w-full xl:w-[60%] relative z-30">
        <RoleBreadcrumb role="INSURANCE COORDINATOR" paddingClass={copyPad} />
      </div>

      {/* ===== Stacked layout (mobile only) ===== */}
      <div className={`${copyPad} md:hidden pt-6 pb-10 flex flex-col items-center text-center gap-5`}>
        <H1 className="text-[#00AA72] leading-tight">
          Streamline Claims, Maximize Revenue
        </H1>
        <P className="text-[#141414] max-w-md">
          Submit clean claims, track every status, and resolve denials
          faster from one coordinated workspace.
        </P>
        <button type="button" className={ctaButtonClass}>
          Get Started
        </button>

        <VisualBlock
          heightClass="h-[320px]"
          cardRowsClass="grid-rows-[210px_110px]"
        />
      </div>

      {/* ===== Tablet (md–lg): left text, right visuals ===== */}
      <div className={`hidden md:flex xl:hidden ${copyPad} py-8 items-center gap-8`}>
        <div className="w-[42%] flex flex-col justify-center gap-5 shrink-0">
          <H1 className="text-[#00AA72] leading-tight">
            Streamline Claims,
            
            Maximize Revenue
          </H1>
          <P className="text-[#141414] max-w-md">
            Submit clean claims, track every status, and resolve denials
            faster from one coordinated workspace.
          </P>
          <button type="button" className={ctaButtonClass}>
            Get Started
          </button>
        </div>

        <div className="w-[58%] min-w-0">
          <VisualBlock
            heightClass="h-[340px] lg:h-[380px]"
            cardRowsClass="grid-rows-[230px_110px] lg:grid-rows-[250px_130px]"
          />
        </div>
      </div>

      {/* ===== XL desktop composition (unchanged) ===== */}
      <div className="relative min-h-[460px] px-[40px] md:px-[60px] xl:px-[160px] hidden xl:block">
        <div className="flex flex-col min-w-0 relative z-20 xl:w-1/2">
          <div className="flex flex-1 flex-col justify-center py-8 xl:py-10 gap-5 max-w-lg min-h-[460px]">
            <H1 className="text-[#00AA72] leading-tight">
              Streamline Claims,
              Maximize Revenue
            </H1>
            <P className="text-[#141414] max-w-md">
              Submit clean claims, track every status, and resolve denials
              faster from one coordinated workspace.
            </P>
            <button type="button" className={ctaButtonClass}>
              Get Started
            </button>
          </div>
        </div>

        <div className="absolute top-[-60px] right-[90px] xl:right-[190px] w-[42%] max-w-[560px] grid grid-cols-[0.88fr_1fr] items-stretch gap-0 z-40">
          <div className="grid h-[500px] grid-rows-[330px_170px] gap-0">
            <div className="bg-[#e0fcf4] p-5 xl:p-6 flex flex-col justify-end relative overflow-hidden h-[330px]">
              <div
                className="absolute inset-0 opacity-100 pointer-events-none"
                style={{
                  backgroundImage: "url('/EHR-PMS/InsuranceCoordinator/img1.png')",
                  backgroundSize: "cover",
                }}
              />
              <div className="relative z-10">
                <div className="mb-3 text-3xl text-[#00AA72] font-light">⟶</div>
                <P className="text-[#141414] max-w-[220px]">
                  Submit clean claims, track every status, and resolve denials faster. Start Today.
                </P>
              </div>
            </div>

            <div className="bg-[#f0f0f0] p-5 xl:p-6 flex flex-col justify-center h-[170px]">
              <H1 className="mb-1 text-black">99%</H1>
              <P className="text-[#141414]">Claim Submission Accuracy Rate</P>
            </div>
          </div>

          <div className="overflow-hidden h-[500px]">
            <img
              src="/EHR-PMS/InsuranceCoordinator/img2.png"
              alt="Insurance coordination team"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSec;
