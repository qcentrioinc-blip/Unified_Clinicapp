import { H2, H4, P } from "../../../styles/Typography";

const pillars = [
  {
    image: "/EHRIcons/HandsTogether.svg",
    title: "Unify Clinical and Administrative Data",
    description:
      "Integrate EHR documentation with scheduling and billing in a single patient record, eliminating redundant data entry and errors.",
  },
  {
    image: "/EHRIcons/UserHeadset.svg",
    title: "Automate Patient Engagement Workflows",
    description:
      "Empower patients with self-scheduling, digital check-in, and a portal for lab results, consents, and telehealth visits.",
  },
  {
    image: "/EHRIcons/Tachometer.svg",
    title: "Streamline Revenue Cycle Management",
    description:
      "From automated coding and claims submission to transparent payment tracking, ensure a healthy and visible financial workflow.",
  },
];

const Pillar = () => {
  return (
    <section className="bg-white py-10">
      <div className="px-10 md:px-15 xl:px-40">
        {/* Heading */}
        <div className="max-w-2xl mb-14">
          <H2 className="uppercase leading-tight">
            Our Four Pillars of Unified Practice Management
          </H2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className={`relative w-full pt-8 md:px-6 lg:px-8 xl:px-10 ${
                index !== 0
                  ? "md:border-l md:border-solid md:border-[#00AA72]"
                  : ""
              }`}
            >
              {/* Top Green Line */}
              <div className="absolute top-0 left-0 md:left-6 lg:left-8 xl:left-10 h-1 w-[78%] bg-[#00AA72]" />

              {/* Icon */}
              <div className="mb-8">
                <img src={pillar.image} alt={pillar.title} className="w-10 h-10" />
              </div>

              {/* Title */}
              <H4 className=" mb-5">
                {pillar.title}
              </H4>

              {/* Description */}
              <P className="max-w-xs">
                {pillar.description}
              </P>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillar;
