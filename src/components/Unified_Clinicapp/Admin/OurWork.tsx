import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { H2, H3, P } from "../../../styles/Typography";

const cards = [
  {
    id: 1,
    title: "Manual Appointment Tracking & Confusion",
    text: "Stop calling patients or checking paper schedules. See every appointment's real-time status clearly on your dashboard.",
    image: "/EHR-PMS/Blogs/img1.png",
  },
  {
    id: 2,
    title: "Scattered Communication & Missed Tasks",
    text: "End chasing down staff for updates. All messages and follow-ups are logged and assigned in one central hub.",
    image: "/EHR-PMS/Blogs/img2.png",
  },
  {
    id: 3,
    title: "Manual Reporting & Revenue Blind Spots",
    text: "Remove spreadsheet work for reports. Get instant financial and appointment analytics with a few clicks.",
    image: "/EHR-PMS/Blogs/img3.png",
  },
];

const premiumEase = [0.22, 1, 0.36, 1] as const;
const IMAGE_H = 440;
const padX = "px-[40px] md:px-[60px] xl:px-[160px]";

export default function OurWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);

      setProgress(raw);
      setActiveIndex(
        Math.min(Math.floor(raw * cards.length * 0.9999), cards.length - 1)
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const imageY = -progress * IMAGE_H * (cards.length - 1);

  return (
    <>
      {/* Desktop sticky (xl+) — past iPad Pro */}
      <section
        ref={sectionRef}
        className="bg-white hidden xl:block relative"
        style={{ height: `${cards.length * 100}vh` }}
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className={`${padX} mb-10`}>
            <H2 className="text-[#00AA72] mt-0">
              Eliminate These Common <br />
              Administrative Headaches
            </H2>
          </div>

          <div className={`flex ${padX} gap-12 items-center`}>
            <div className="w-[45%] space-y-8">
              {cards.map((card, index) => {
                const start = index / cards.length;
                const peak = Math.min((index + 0.45) / cards.length, 1);
                const local =
                  progress <= start
                    ? 0
                    : progress >= peak
                      ? 1
                      : (progress - start) / (peak - start);

                return (
                  <motion.div
                    key={card.id}
                    animate={{
                      opacity: local,
                      y: (1 - local) * 28,
                    }}
                    transition={{ duration: 0.35, ease: premiumEase }}
                    style={{ pointerEvents: local < 0.05 ? "none" : "auto" }}
                  >
                    <H3 className="mb-2 text-gray-900">{card.title}</H3>
                    <P className="leading-relaxed text-gray-700 max-w-md">
                      {card.text}
                    </P>
                  </motion.div>
                );
              })}
            </div>

            <div className="w-[55%] flex items-center">
              <div
                className="relative w-full overflow-hidden rounded-2xl shadow-xl"
                style={{ height: IMAGE_H }}
              >
                <div
                  className="absolute inset-x-0 top-0 will-change-transform"
                  style={{
                    transform: `translate3d(0, ${imageY}px, 0)`,
                    transition: "transform 0.08s linear",
                  }}
                >
                  {cards.map((card, index) => (
                    <div
                      key={card.id}
                      className="relative w-full overflow-hidden"
                      style={{ height: IMAGE_H }}
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover"
                        draggable={false}
                      />
                      <div
                        className="absolute inset-0 bg-black/25 pointer-events-none transition-opacity duration-500"
                        style={{
                          opacity: activeIndex === index ? 0 : 0.22,
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-black/5" />
              </div>
            </div>
          </div>

          <div className="absolute right-8 xl:right-16 top-1/2 -translate-y-1/2 flex flex-col gap-3">
            {cards.map((card, index) => (
              <motion.div
                key={card.id}
                className="w-1.5 rounded-full bg-[#00AA72]"
                animate={{
                  height: activeIndex === index ? 28 : 8,
                  opacity: activeIndex === index ? 1 : 0.3,
                }}
                transition={{ duration: 0.4, ease: premiumEase }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile / tablet / iPad Pro stacked */}
      <section className={`xl:hidden bg-white ${padX} py-10`}>
        <div className="flex items-center justify-start mb-6">
          <H2 className="text-[#00AA72] mt-0">
            Eliminate These Common Administrative Headaches
          </H2>
        </div>
        <div className="space-y-8">
          {cards.map((card) => (
            <div key={card.id} className="space-y-4">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-[200px] sm:h-[220px] md:h-[240px] object-cover rounded-md"
              />
              <div>
                <H3 className="mb-2 text-gray-900">{card.title}</H3>
                <P className="text-gray-700">{card.text}</P>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
