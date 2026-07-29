import { useEffect, useRef, useState } from "react";
import { H2, H4, P } from "../../../styles/Typography";

const PillarsGrid = () => {
  const card = [
    {
      title: "Unify Clinical and Administrative Data",
      desc: "Integrate EHR documentation with scheduling and billing in a single patient record, eliminating redundant data entry and errors.",
      image: "/EHRIcons/OpenFolder.svg"
    },
    {
      title: "Automate Patient Engagement Workflows",
      desc: "Empower patients with self-scheduling, digital check-in, and a portal for lab results, consents, and telehealth visits.",
      image: "/EHRIcons/HospitalUser.svg"
    },
    {
      title: "Streamline Revenue Management Cycle",
      desc: "From automated coding and claims submission to transparent payment tracking, ensure a healthy and visible financial workflow for your practice.",
      image: "/EHRIcons/MasterPlan.svg"
    },
  ];

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full py-10">
      <div className="px-[40px] md:px-[60px] xl:px-[160px]">
        
        {/* Centered Heading and Paragraph */}
        <div className=" mx-auto mb-10">
          <H2 className="text-[#00AA72] mb-4 text-left max-w-[400px]">
            Our Four Pillars of Unified Practice Management
          </H2>
          {/* <P className="">
            Discover how our comprehensive platform seamlessly connects every part of your practice, driving efficiency and superior patient care.
          </P> */}
        </div>

        {/* Pillars Grid */}
        <div ref={sectionRef} className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {card.map((item, index) => (
              <div
                key={index}
                className="relative flex flex-col space-y-4 lg:min-h-[200px]"
              >
                <img
                  src={item.image}
                  alt=""
                  className="w-10 h-10 object-contain overflow-visible"
                />

                <H4 className="text-black max-w-[200px]">
                  {item.title}
                </H4>

                <P className="pr-4 text-[#141414] max-w-[300px]">
                  {item.desc}
                </P>

                {index !== 2 && (
                  <div
                    className="absolute top-0 right-0 w-[2px] bg-[#00AA72] hidden lg:block"
                    style={{
                      height: isVisible ? "90%" : "0",
                      transition: "height 2s ease-out",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PillarsGrid;