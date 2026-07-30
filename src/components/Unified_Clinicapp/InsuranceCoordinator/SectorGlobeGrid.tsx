import { HeartPulse, ChartNoAxesCombined, Factory, Store } from "lucide-react";
import { H2, H4, P } from "../../../styles/Typography";
import "./SectorGlobeGrid.css";

const PLANES = 12;
const SPOKES = 36;

const sectors = [
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "HIPAA-compliant cloud offerings that enable healthcare providers to manage patient data securely and scale operations as needed.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Finance",
    description:
      "Secure and compliant cloud infrastructure designed for financial institutions, facilitating real-time data analysis and transaction processing.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Azure cloud service offerings that support manufacturing processes, from supply chain optimization to IoT and innovative factory enablement.",
  },
  {
    icon: Store,
    title: "Retail",
    description:
      "Harness Azure to analyze customer data, manage inventory efficiently, and provide a personalized shopping experience with intelligent recommendations.",
  },
];

function CssSphere() {
  return (
    <div className="sphere-main-wrapper" aria-hidden>
      <div className="sphere-wrapper">
        {Array.from({ length: PLANES }, (_, p) => (
          <div key={p} className={`plane plane-${p + 1}`}>
            {Array.from({ length: SPOKES }, (_, s) => (
              <div key={s} className={`spoke spoke-${s + 1}`}>
                <div className="dot" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const SectorGlobeGrid = () => {
  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="px-[40px] md:px-[60px] xl:px-[160px]">
        <H2 className="text-center text-[#141414] uppercase mb-10 max-w-5xl mx-auto leading-tight">
          Specialized Azure Cloud Services for Every Sector
        </H2>

        <div className="services-of-sub-service-holder flex flex-col xl:flex-row items-center gap-10 xl:gap-16">
          {/* Left — CSS 3D sphere (desktop only) */}
          <div className="subservice-aniation-container hidden xl:flex w-[45%] items-center justify-center min-h-[300px]">
            <CssSphere />
          </div>

          {/* Right — sector cards */}
          <div className="w-full xl:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-10 sm:gap-x-12 md:gap-x-16 xl:gap-x-14 content-center">
            {sectors.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="sub-service-card flex flex-col items-start gap-3 pr-2 sm:pr-4"
                >
                  <div className="sub-service-card-icon-container w-9 h-9 text-[#00AA72]">
                    <Icon className="w-full h-full" strokeWidth={1.75} aria-hidden />
                  </div>
                  <H4 className="text-[#00AA72] uppercase tracking-wide">
                    {item.title}
                  </H4>
                  <P className="max-w-xs">
                    {item.description}
                  </P>
                  <div className="w-14 h-1 bg-[#00AA72]" />
                  
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectorGlobeGrid;
