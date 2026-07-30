import { motion } from "framer-motion";
import { H2, H4, P } from "../../../styles/Typography";

const easeOut = [0.4, 0, 0.2, 1] as const;

const featureCards = [
  {
    icon: "/EHR-PMS/Receptionist/icon1.svg",
    title: "Faster Patient Intake",
    description:
      "Digital forms and self check-in cut registration time significantly, reducing front-desk congestion.",
  },
  {
    icon: "/EHR-PMS/Receptionist/icon2.svg",
    title: "Reduced Wait Times",
    description:
      "Live tracking of patient flow and room status allows for better coordination and shorter delays.",
  },
  {
    icon: "/EHR-PMS/Receptionist/icon3.svg",
    title: "Fewer Missed Calls",
    description:
      "The unified communication hub ensures all patient calls and messages are logged and managed.",
  },
];

const cardMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

const ImageWithCards = () => {
  return (
    <section className="bg-white overflow-hidden py-10 md:py-14">
      <div className="px-10 md:px-15 xl:px-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-stretch">
          {/* Left — image */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: easeOut }}
            className="order-2 lg:order-1 rounded-2xl overflow-hidden min-h-70 sm:min-h-90 lg:min-h-130"
          >
            <img
              src="/EHR-PMS/InsuranceCoordinator/imgwithcards.webp"
              alt="Professional interaction"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* Right — header + cards */}
          <div className="order-1 lg:order-2 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easeOut }}
            >
              <H2 className="text-[#00AA72] mb-4">
                Measurable Front-Desk Improvements
              </H2>

              <P className=" max-w-md mb-6">
                Our platform delivers clear, tangible results that make your
                daily work smoother and your clinic run better.
              </P>

              <hr className="border-0 h-px w-full bg-linear-to-r from-[#D1D5DB] via-[#9CA3AF] to-[#00AA72]" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-5 md:gap-6"
            >
              {featureCards.map((card) => (
                <motion.div
                  key={card.title}
                  variants={cardMotion}
                  className="bg-[#F5F5F5] rounded-xl p-5 md:p-6 flex flex-col items-start"
                >
                  <img
                    src={card.icon}
                    alt=""
                    loading="lazy"
                    className="w-9 h-9 mb-4 object-contain"
                    aria-hidden
                  />
                  <H4 className="text-[#141414] mb-2">{card.title}</H4>
                  <P className="">{card.description}</P>
                </motion.div>
              ))}

              {/* Stats donut card */}
              <motion.div
                variants={cardMotion}
                className="bg-[#F5F5F5] rounded-xl p-5 md:p-6 flex flex-row items-center justify-between gap-4 sm:gap-5 min-w-0"
              >
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 xl:w-36 xl:h-36 shrink-0">
                  <div className="absolute inset-0 rounded-full border-12 border-[#A7E8CA]" />
                  <div
                    className="absolute inset-0 rounded-full border-12 border-[#48CA8E] border-t-transparent border-r-transparent"
                    style={{ transform: "rotate(45deg)" }}
                  />
                  <div
                    className="absolute inset-0 rounded-full border-12 border-[#0F344B] border-t-transparent border-r-transparent"
                    style={{ transform: "rotate(290deg)" }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-quadran text-3xl font-semibold text-[#141414] leading-none">
                      22
                    </span>
                    <span className="font-quadran text-xs text-black mt-1">
                      Duis
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 min-w-0 flex-1">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#A7E8CA] shrink-0" />
                    <P className="wrap-break-word">velit</P>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#48CA8E] shrink-0" />
                    <P className="wrap-break-word">velit</P>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#0F344B] shrink-0" />
                    <P className="wrap-break-word">velit</P>
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageWithCards;
