import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img1 from "/EHR-PMS/LandingPage/img1.jpg";

import { H2, H3, H4, P } from "../../../styles/Typography";

const Benefits = () => {
  const points = [
    {
      title: "Comprehensive Appointment Status Dashboard",
      desc: "View every appointment's live status from pending to completed in one screen to optimize patient flow and staff allocation.",
      image: img1,
    },
    {
      title: "Centralized Task & Communication Hub",
      desc: "Manage all patient follow-ups, provider messages, and team assignments from a single, organized to-do list interface.",
      image: img1,
    },
    {
      title: "Filter-Driven Reporting & Analytics",
      desc: "Generate instant reports on appointments, revenue, and provider performance using dynamic filters for data-driven decisions.",
      image: img1,
    },
  ];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const vh = window.innerHeight;
        const scrollable = Math.max(rect.height - vh, 1);
        const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
        const progress = scrolled / scrollable;

        const index = Math.min(
          Math.floor(progress * points.length * 0.9999),
          points.length - 1
        );

        setActiveIndex((prev) => (prev === index ? prev : index));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [points.length]);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[80vh] xl:min-h-[300vh]"
    >
      <div className="xl:sticky px-[40px] md:px-[60px] xl:px-[160px] xl:top-0 xl:h-screen flex flex-col justify-center items-start py-10 xl:py-0">
        <div className="w-full max-w-2xl mb-8 xl:mt-10">
          <H2 className="text-left text-[#00AA72]">
            Essential Tools for Clinic Administration
          </H2>
        </div>

        {/* Desktop sticky (xl+) — past iPad Pro */}
        <div className="hidden xl:flex w-full max-w-8xl items-center gap-12">
          <div className="flex flex-col w-[40%] gap-1">
            {points.map((point, i) => {
              const isActive = activeIndex === i;
              return (
                <motion.div
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`
                    py-8 px-6 cursor-pointer transition-all duration-500 ease-out border-l-4
                    ${
                      isActive
                        ? "bg-[#F1F1F1] border-[#00AA72] opacity-100"
                        : "bg-transparent border-transparent opacity-50 hover:opacity-80"
                    }
                  `}
                  style={{ borderRadius: "6px" }}
                >
                  <H4 className="text-gray-900">{point.title}</H4>
                  <P className="mt-3 max-w-md text-gray-700">{point.desc}</P>
                </motion.div>
              );
            })}
          </div>

          <div className="w-[60%] flex justify-center items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeIndex}
                src={points[activeIndex].image}
                alt={points[activeIndex].title}
                className="w-full max-w-2xl h-[500px] rounded-2xl shadow-2xl object-contain"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / tablet / iPad Pro stacked */}
        <div className="xl:hidden flex flex-col gap-12 w-full">
          {points.map((point, i) => (
            <div key={i} className="flex flex-col gap-6">
              <div className="p-6 rounded-xl bg-[#F1F1F1] border-t-4 border-[#00AA72]">
                <H3 className="text-gray-900 mb-2">{point.title}</H3>
                <P className="text-gray-700">{point.desc}</P>
              </div>
              <div className="overflow-hidden rounded-xl shadow-lg h-[180px] sm:h-[200px] md:h-[220px]">
                <img
                  src={point.image}
                  alt={point.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
