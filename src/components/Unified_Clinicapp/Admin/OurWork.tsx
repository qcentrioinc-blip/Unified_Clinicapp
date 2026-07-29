import { useEffect, useRef, useState } from "react";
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

export default function OurWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handler = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollTop = -rect.top;
      const sectionHeight = rect.height - window.innerHeight;
      const progress = Math.min(Math.max(scrollTop / sectionHeight, 0), 1);

      const index = Math.floor(progress * cards.length);
      setActiveIndex(Math.min(index, cards.length - 1));
    };

    window.addEventListener("scroll", handler);
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="bg-white hidden lg:block"
        style={{ height: "150vh" }}
      >
        <div className="flex items-center px-[40px] md:px-[60px] xl:px-[160px] justify-start pt-20">
          <H2 className="text-[#00AA72] dark:text-white mt-0">
            Eliminate These Common <br />Administrative Headaches
          </H2>
        </div>
        <div className="sticky top-16 flex px-[40px] md:px-[60px] xl:px-[160px] gap-12 items-center">
          {/* LEFT CONTENT — STACKS */}
          <div className="w-[45%] pt-4 space-y-8">
            {cards.map((card, index) => (
              <div
                key={card.id}
                className="transition-all duration-700"
                style={{
                  opacity: activeIndex >= index ? 1 : 0,
                  transform:
                    activeIndex >= index
                      ? "translateY(0)"
                      : "translateY(40px)",
                }}
              >
                <H3 className="mb-2 text-gray-900">
                  {card.title}
                </H3>
                <P className="leading-relaxed text-gray-700 max-w-md">
                  {card.text} 
                </P>
              </div>
            ))}
          </div>

          {/* RIGHT IMAGE — SINGLE VIEWPORT */}
          <div className="w-[55%] flex items-center">
            <div className="relative w-full h-[440px] overflow-hidden rounded-2xl shadow-xl">
              {cards.map((card, index) => (
                <img
                  key={card.id}
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out"
                  style={{
                    transform: `translateY(${(index - activeIndex) * 110}%)`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="lg:hidden bg-white px-4 py-8">
        <div className="flex items-center justify-start mb-6">
          <H2 className="text-[#00AA72] mt-0">
            Eliminate These Common <br /> Administrative Headaches
          </H2>
        </div>
        <div className="space-y-8">
          {cards.map((card) => (
            <div key={card.id} className="space-y-4">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-[240px] sm:h-[280px] object-cover rounded-md"
              />
              <div>
                <H3 className="mb-2 text-gray-900">
                  {card.title}
                </H3>
                <P className="text-gray-700">
                  {card.text}
                </P>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}