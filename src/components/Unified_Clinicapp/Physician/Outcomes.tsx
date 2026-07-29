import { useState } from "react";
import { FileText, AlertCircle, FileEdit } from "lucide-react";
import { motion } from "framer-motion";
import { H2, H3, H4, P } from "../../../styles/Typography";
import { ctaButtonClass } from "../../../styles/ctaButton";

type Outcome = {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
  cta: string;
};

const outcomes: Outcome[] = [
  {
    id: 1,
    title: "Lost Patient Information",
    description:
      "Never scramble for missing charts or labs again. Every piece of patient data, history, medications, results is unified in one accessible, secure profile.",
    image: "/EHR-PMS/Physician/img3.webp",
    icon: FileText,
    cta: "Learn More",
  },
  {
    id: 2,
    title: "Billing and Coding Errors",
    description:
      "Stop dealing with claim denials from manual errors. Integrated coding suggestions and automated claim scrubbing ensure accurate submissions and faster reimbursements.",
    image: "/EHR-PMS/Physician/img5.webp",
    icon: AlertCircle,
    cta: "Explore Features",
  },
  {
    id: 3,
    title: "Cumbersome Charting Processes",
    description:
      "Eliminate slow, manual documentation. Smart templates and auto-populated fields cut charting time in half, letting you complete notes quickly and accurately.",
    image: "/EHR-PMS/Physician/img4.webp",
    icon: FileEdit,
    cta: "See How",
  },
];

const Outcomes = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <>
      <section className="relative w-full bg-white pt-4 pb-14">
        
        {/* =========================================================
            1. MOBILE & TABLET STATIC LAYOUT (< xl screens)
           ========================================================= */}
        <div className="block xl:hidden max-w-2xl mx-auto space-y-10 px-[40px] md:px-[60px] xl:px-[160px]">
          <div className="text-center space-y-4">
            <H2 className="text-[#00AA72]">Physician Pain Points Solved</H2>
          </div>

          <div className="space-y-8 pt-2">
            {outcomes.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-[#063b39] rounded-sm p-6 border border-gray-100 dark:border-gray-800 space-y-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#00AA72] flex items-center justify-center text-white shadow-md">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <H3 className="text-[#00AA72] ">{item.title}</H3>
                  </div>

                  <P className="text-gray-700 dark:text-gray-200">{item.description}</P>

                  <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden  shadow-sm border border-gray-200 dark:border-gray-800 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <button type="button" className={ctaButtonClass}>
                    {item.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            2. DESKTOP SPLIT LAYOUT (>= xl screens)
           ========================================================= */}
        <div className="hidden xl:block relative w-full px-[40px] md:px-[60px] xl:px-[160px]">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <H2 className="text-[#00AA72] ">Physician Pain Points Solved</H2>
          </div>

          <div className="w-full max-w-7xl mx-auto flex items-center gap-12 h-[380px]">
            
            {/* Left Column: Centered Content (Heading, mb-2, Para, mb-2, Button) */}
            <div className="w-full max-w-md flex flex-col justify-start items-center text-left h-full py-2">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full flex flex-col items-left"
              >
                <H3 className="text-[#00AA72]  mb-2">
                  {outcomes[activeIndex].title}
                </H3>
                <P className=" mb-2 max-w-sm">
                  {outcomes[activeIndex].description}
                </P>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                  className="pt-2"
                >
                  <button type="button" className={ctaButtonClass}>
                    {outcomes[activeIndex].cta}
                  </button>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: Expanding Accordion Cards with Full-View Images */}
            <div className="flex-1 flex gap-3 h-full">
              {outcomes.map((item, index) => {
                const isActive = activeIndex === index;
                const IconComponent = item.icon;

                return (
                  <div
                    key={index}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`relative rounded-tr-[2.5rem] rounded-tl-xl rounded-bl-xl rounded-br-xl overflow-hidden transition-all duration-700 ease-in-out cursor-pointer flex flex-col justify-between shadow-2xl ${
                      isActive
                        ? "flex-[3]"
                        : "flex-[0.55] bg-gradient-to-t from-[#001a11] via-[#003825] to-[#005c3d]"
                    }`}
                  >
                    {isActive ? (
                      /* Active Card: Full-View Image Display */
                      <div className="relative w-full h-full flex flex-col justify-between p-6  overflow-hidden">
                        <motion.div
                          className="absolute inset-0 z-0 flex items-center justify-center p-4"
                          initial={{ scale: 1.05 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>

                        <div className="relative z-10 flex justify-end items-center">
                          <motion.div
                            className="w-12 h-12 rounded-full bg-[#00AA72]/90 backdrop-blur-md flex items-center justify-center text-white shadow-xl border border-white/20"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <IconComponent className="w-6 h-6" />
                          </motion.div>
                        </div>
                      </div>
                    ) : (
                      /* Inactive Vertical Tab */
                      <div className="relative w-full h-full flex flex-col justify-between items-center py-8 px-2">
                        <div className="my-auto flex items-center justify-center h-full">
                          <H4 className="tracking-wider whitespace-nowrap -rotate-90 origin-center text-white/90">
                            {item.title}
                          </H4>
                        </div>

                        <div className="mt-auto flex flex-col items-center space-y-3">
                          <div className="w-6 h-[1px] bg-white/30" />
                          <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white border border-white/20 shadow-inner">
                            <IconComponent className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </section>
    </>
  );
};

export default Outcomes;