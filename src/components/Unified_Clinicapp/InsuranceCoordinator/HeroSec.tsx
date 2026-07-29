import { H1, H3, P } from "../../../styles/Typography";
import { ctaButtonClass } from "../../../styles/ctaButton";
import RoleBreadcrumb from "../../shared/RoleBreadcrumb";

const copyPad = "px-[40px] md:px-[60px] xl:px-[160px]";
const heroNavClearance = "pt-[72px] lg:pt-[80px]";

const HeroSec = () => {
  return (
    <section className={`w-full bg-white overflow-hidden ${heroNavClearance}`}>
      <div className="w-full lg:w-[60%] relative z-30">
        <RoleBreadcrumb role="INSURANCE COORDINATOR" paddingClass={copyPad} />
      </div>

      <div className="relative min-h-[420px] lg:min-h-[460px] px-[40px] md:px-[60px] xl:px-[160px]">
        {/* Left: copy */}
        <div className="flex flex-col min-w-0 relative z-20 lg:w-1/2">
          <div className="flex flex-1 flex-col justify-center py-8 lg:py-10 gap-5 max-w-lg min-h-[420px] lg:min-h-[460px]">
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

        {/* Right: visual block mirrors Physician/Admin hero shell */}
        <div className="hidden lg:grid absolute top-[-60px] right-[90px] xl:right-[190px] w-[42%] max-w-[560px] grid-cols-[0.88fr_1fr] items-stretch gap-0 z-40">
          <div className="grid h-[500px] grid-rows-[330px_170px] gap-0">
            <div className="bg-[#e0fcf4] p-5 lg:p-6 flex flex-col justify-end relative overflow-hidden h-[330px]">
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

            <div className="bg-[#f0f0f0] p-5 lg:p-6 flex flex-col justify-center h-[170px]">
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

        {/* Mobile visual block */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-[0.82fr_1fr] gap-4 pb-8">
          <div className="flex flex-col gap-4">
            <div className="bg-[#e0fcf4] p-4 flex flex-col justify-end relative overflow-hidden min-h-[180px]">
              <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  backgroundImage: "url('/EHR-PMS/InsuranceCoordinator/img1.png')",
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                }}
              />
              <div className="relative z-10">
                <div className="mb-3 text-3xl text-[#00AA72] font-light">⟶</div>
                <p className="text-[13px] md:text-[14px] font-quicksand font-medium text-[#141414] leading-relaxed">
                  Submit clean claims, track every status, and resolve denials faster. Start Today.
                </p>
              </div>
            </div>

            <div className="bg-[#f0f0f0] p-4 flex flex-col justify-center min-h-[110px]">
              <H3 className="mb-1 text-black text-3xl font-bold">99%</H3>
              <P className="text-[#141414] text-sm">Claim Submission Accuracy Rate</P>
            </div>
          </div>

          <div className="overflow-hidden min-h-[240px]">
            <img
              src="/EHR-PMS/InsuranceCoordinator/img2.png"
              alt="Insurance coordination team"
              className="w-full h-full object-cover min-h-[240px]"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSec;
