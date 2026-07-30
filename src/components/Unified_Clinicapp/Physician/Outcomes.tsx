import { useState, useRef, useEffect, useCallback } from "react";
import { FileText, AlertCircle, FileEdit, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { H2, H3, H4, P } from "../../../styles/Typography";
import { ctaButtonClass } from "../../../styles/ctaButton";

/** Premium ease — slow start, soft settle */
const premiumEase = [0.22, 1, 0.36, 1] as const;
const cardExpandTransition = { duration: 0.85, ease: premiumEase };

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
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollButtons();
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-outcome-card]");
    const amount = card ? card.offsetWidth + 16 : el.clientWidth * 0.85;
    el.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
  };

  return (
    <>
      <section className="relative w-full bg-white pt-4 pb-14">
        
        {/* =========================================================
            1. MOBILE & TABLET HORIZONTAL SCROLL (< xl)
           ========================================================= */}
        <div className="block xl:hidden px-[40px] md:px-[60px]">
          <div className="flex items-start justify-between gap-4 mb-6">
            <H2 className="text-[#00AA72] flex-1">Physician Pain Points Solved</H2>

            <div className="flex items-center gap-2 shrink-0 pt-1">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                disabled={!canScrollPrev}
                aria-label="Previous outcome"
                className="w-10 h-10 rounded-full border border-[#00AA72]/40 flex items-center justify-center text-[#00AA72] transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#00AA72]/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                disabled={!canScrollNext}
                aria-label="Next outcome"
                className="w-10 h-10 rounded-full border border-[#00AA72]/40 flex items-center justify-center text-[#00AA72] transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#00AA72]/10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 -mx-[40px] px-[40px] md:-mx-[40px] md:px-[60px]"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {outcomes.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  data-outcome-card
                  className="snap-start shrink-0 w-[85%] sm:w-[70%] md:w-[55%] bg-gray-50 rounded-sm p-6 border border-gray-100 space-y-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#00AA72] flex items-center justify-center text-white shadow-md shrink-0">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <H3 className="text-[#00AA72]">{item.title}</H3>
                  </div>

                  <P className="text-gray-700">{item.description}</P>

                  <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-gray-200">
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
            
            {/* Left Column: Centered Content */}
            <div className="w-full max-w-md flex flex-col justify-start items-center text-left h-full py-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: premiumEase }}
                  className="w-full flex flex-col items-left"
                >
                  <H3 className="text-[#00AA72] mb-2">
                    {outcomes[activeIndex].title}
                  </H3>
                  <P className="mb-2 max-w-sm">
                    {outcomes[activeIndex].description}
                  </P>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.12, ease: premiumEase }}
                    className="pt-2"
                  >
                    <button type="button" className={ctaButtonClass}>
                      {outcomes[activeIndex].cta}
                    </button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Column: Expanding Accordion Cards */}
            <div className="flex-1 flex gap-3 h-full">
              {outcomes.map((item, index) => {
                const isActive = activeIndex === index;
                const IconComponent = item.icon;

                return (
                  <motion.div
                    key={index}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    initial={false}
                    animate={{
                      flexGrow: isActive ? 3 : 0.55,
                      flexBasis: 0,
                    }}
                    transition={cardExpandTransition}
                    className="relative min-w-0 rounded-tr-[2.5rem] rounded-tl-xl rounded-bl-xl rounded-br-xl overflow-hidden cursor-pointer flex flex-col justify-between shadow-2xl will-change-[flex-grow]"
                    style={{
                      flexShrink: 1,
                      background: isActive
                        ? "transparent"
                        : "linear-gradient(to top, #001a11, #003825, #005c3d)",
                      transition: "background 0.5s ease",
                    }}
                  >
                    {/* Inactive vertical tab — always mounted, fades out */}
                    <motion.div
                      className="absolute inset-0 z-10 flex flex-col justify-between items-center py-8 px-2 pointer-events-none"
                      initial={false}
                      animate={{
                        opacity: isActive ? 0 : 1,
                      }}
                      transition={{
                        duration: isActive ? 0.25 : 0.55,
                        delay: isActive ? 0 : 0.25,
                        ease: premiumEase,
                      }}
                    >
                      <div className="my-auto flex items-center justify-center h-full">
                        <H4 className="tracking-wider whitespace-nowrap -rotate-90 origin-center text-white/90">
                          {item.title}
                        </H4>
                      </div>

                      <div className="mt-auto flex flex-col items-center space-y-3">
                        <div className="w-6 h-px bg-white/30" />
                        <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white border border-white/20 shadow-inner">
                          <IconComponent className="w-4 h-4" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Active image panel — always mounted, fades + scales in */}
                    <motion.div
                      className="absolute inset-0 z-0 overflow-hidden"
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{
                        duration: 0.55,
                        delay: isActive ? 0.15 : 0,
                        ease: premiumEase,
                      }}
                    >
                      <motion.img
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover p-4"
                        initial={false}
                        animate={{
                          scale: isActive ? 1 : 1.08,
                        }}
                        transition={{
                          duration: 0.9,
                          ease: premiumEase,
                        }}
                      />

                      <motion.div
                        className="absolute top-6 right-6 z-10"
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          scale: isActive ? 1 : 0.85,
                        }}
                        transition={{
                          duration: 0.45,
                          delay: isActive ? 0.35 : 0,
                          ease: premiumEase,
                        }}
                      >
                        <div className="w-12 h-12 rounded-full bg-[#00AA72]/90 backdrop-blur-md flex items-center justify-center text-white shadow-xl border border-white/20">
                          <IconComponent className="w-6 h-6" />
                        </div>
                      </motion.div>
                    </motion.div>
                  </motion.div>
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
