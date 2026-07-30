import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { H2, H4, P } from "../../../styles/Typography";
 
const cards = [
  {
    title: "Automate Patient Engagement Workflows",
    description:
      "Empower patients with self-scheduling, digital check-in, and a portal for lab results, consents, and telehealth visits.",
    image: "/EHR-PMS/Receptionist/img3.webp",
  },
  {
    title: "Automate Patient Engagement Workflows",
    description:
      "Empower patients with self-scheduling, digital check-in, and a portal for lab results, consents, and telehealth visits.",
    image: "/EHR-PMS/Receptionist/img4.webp",
  },
  {
    title: "Automate Patient Engagement Workflows",
    description:
      "Empower patients with self-scheduling, digital check-in, and a portal for lab results, consents, and telehealth visits.",
    image: "/EHR-PMS/Receptionist/img5.webp",
  },
];

const FeatureCards = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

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

    const card = el.querySelector<HTMLElement>("[data-feature-card]");
    const amount = card ? card.offsetWidth + 20 : el.clientWidth * 0.85;

    el.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white  dark:bg-[#141414] py-10">
      <div className="px-10 md:px-15 xl:px-40">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 xl:mb-10">
          <H2 className="text-[#00AA72]     mb-4">Your Command Center</H2>
          <P className="text-gray-600 text-sm">
            One unified dashboard gives you full control over patient
            scheduling, communication, and daily clinic operations.
          </P>
        </div>

        {/* Mobile & tablet carousel */}
        <div className="xl:hidden">
          <div className="mb-6 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              disabled={!canScrollPrev}
              aria-label="Previous feature cards"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00AA72]/40 text-[#00AA72] transition disabled:cursor-not-allowed disabled:opacity-30 hover:bg-[#00AA72]/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              disabled={!canScrollNext}
              aria-label="Next feature cards"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00AA72]/40 text-[#00AA72] transition disabled:cursor-not-allowed disabled:opacity-30 hover:bg-[#00AA72]/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {cards.map((card, index) => (
              <div
                key={index}
                data-feature-card
                className="group w-[84%] shrink-0 snap-start sm:w-[68%] md:w-[48%]"
              >
                <div className="overflow-hidden rounded-tl-[4rem]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-60"
                  />
                </div>

                <div className="bg-white p-5 transition-all duration-300 hover:bg-[#F7FFEC]">
                  <H4 className="mb-3 text-[28px] font-semibold leading-tight text-[#2B2B2B]">
                    {card.title}
                  </H4>

                  <P className="text-base leading-7 text-[#666666]">
                    {card.description}
                  </P>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop grid */}
        <div className="mt-6 hidden grid-cols-3 gap-12 xl:grid">
          {cards.map((card, index) => (
            <div key={index} className="group">
              <div className="overflow-hidden rounded-tl-[6rem]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-65 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="bg-white p-5 transition-all duration-300 hover:bg-[#F7FFEC]">
                <H4 className="mb-3 text-[28px] font-semibold leading-tight text-[#2B2B2B]">
                  {card.title}
                </H4>

                <P className="text-base leading-7 text-[#666666]">
                  {card.description}
                </P>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
 
export default FeatureCards;
