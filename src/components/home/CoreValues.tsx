import { H4, P } from "../../styles/Typography";

const CoreValues = () => {
  const cards = [
    {
      title: "People-First Approach",
      description:
        "We prioritize talent development and maintain high employee retention rates.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-full h-full text-[#009565]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      title: "Strategic Innovation",
      description:
        "We lead enterprises through digital transformation with strategic foresight and expertise.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-full h-full text-[#009565]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"
          />
          <circle cx="18" cy="6" r="1.5" fill="currentColor" />
          <circle cx="6" cy="20" r="1.5" fill="currentColor" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 6a12 12 0 00-12 14"
            strokeDasharray="4 4"
          />
        </svg>
      ),
    },
    {
      title: "Client-Centric Focus",
      description:
        "Our 100% referenceability rate reflects our commitment to quality and client trust.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-full h-full text-[#009565]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h.01M15 12h.01M12 12h.01M12 21a9 9 0 100-18 9 9 0 000 18z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.5 16a4.978 4.978 0 007 0"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v2m0 14v2m9-9h-2M5 12H4m14.485-6.485l-1.414 1.414M6.929 17.07l-1.414 1.414m0-11.314l1.414 1.414M17.07 17.07l1.414 1.414"
          />
        </svg>
      ),
    },
    {
      title: "Strategic Innovation",
      description:
        "We lead enterprises through digital transformation with strategic foresight and expertise.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-full h-full text-[#009565]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"
          />
          <circle cx="18" cy="6" r="1.5" fill="currentColor" />
          <circle cx="6" cy="20" r="1.5" fill="currentColor" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 6a12 12 0 00-12 14"
            strokeDasharray="4 4"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full bg-[#009565] flex justify-center items-center font-sans">
      <div className="w-full max-w-[1440px] min-h-[340px] pt-[40px] pb-[40px] px-6 md:px-[60px] xl:px-[160px] flex items-center justify-center">
        
        {/* Changed to lg:grid-cols-4 to fit all 4 cards in one row on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6 w-full justify-items-center items-stretch">
          
          {cards.map((card, index) => (
            <div
              key={index}
              // Removed max-w-[353px] so the grid handles the sizing automatically.
              // Added h-full to ensure cards stretch to equal heights if text wraps differently.
              className="bg-white rounded-none rounded-bl-[60px] p-[20px] xl:p-[24px] w-full h-full min-h-[229px] shadow-sm flex flex-col items-start transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="w-[45px] h-[45px] flex-shrink-0">
                {card.icon}
              </div>

              {/* Responsive text sizing to prevent layout breaking on narrower screens */}
              <H4 className="pt-[24px] text-[#009565]">
                {card.title}
              </H4>

              <P className="py-[16px] ">
                {card.description}
              </P>
            </div>
          ))}
          
        </div>
      </div>
    </section>
  );
};

export default CoreValues;