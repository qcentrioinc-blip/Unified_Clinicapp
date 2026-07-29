import { useRef } from "react";
import ComplianceIcon from "/BuiltFor/team.svg";
import BillingIcon from "/BuiltFor/database-management.svg";
import { H2, H3, P } from "../../../styles/Typography";
import { motion, useInView, type Variants } from "framer-motion";
import { ctaButtonClass } from "../../../styles/ctaButton";

// Character float animation for the heading
const floatContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.02,
    },
  },
};

const floatCharVariants: Variants = {
  hidden: { opacity: 0, y: "15%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.4, ease: [0.25, 1, 0.4, 1] },
  },
};

// Container variants for the grid items
const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// Smooth Card & Content Animation Variants
const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const PhysicianFriendlyEHR = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  const headingText = "The Physician Friendly EHR";

  const cards = [
    {
      icon: ComplianceIcon,
      title: "Unify Clinical and Administrative Data",
      description:
        "Integrate EHR documentation with scheduling and billing in a single patient record, eliminating redundant data entry and errors.",
    },
    {
      icon: BillingIcon,
      title: "Unify Clinical and Administrative Data",
      description:
        "Integrate EHR documentation with scheduling and billing in a single patient record, eliminating redundant data entry and errors.",
    },
  ];

  const splitHeading = headingText.split("").map((char, index) => (
    <motion.span
      key={index}
      variants={floatCharVariants}
      style={{ display: "inline-block", transformOrigin: "50% 0%" }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  ));

  return (
    <section ref={sectionRef} className="relative w-full py-16 bg-white">
      <div className="max-w-full px-[40px] md:px-[60px] xl:px-[160px]">
        
        {/* Main Grid Container (3 Columns: 1 for Text/Button, 2 for Cards) */}
        <motion.div 
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={gridVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center"
        >
          
          {/* Column 1: Heading and Action Button */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col items-start justify-center pr-0 lg:pr-6"
          >
            <H2 className="mb-6 text-[#009565] overflow-hidden">
              <motion.span
                className="inline-block"
                variants={floatContainerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                {splitHeading}
              </motion.span>
            </H2>

            <button type="button" className={ctaButtonClass}>
              See How
            </button>
          </motion.div>

          {/* Columns 2 & 3: Cards */}
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative border border-gray-100 bg-[#F9F9F9] rounded-sm overflow-hidden h-full shadow-sm"
            >
              {/* Top Green Border Accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#009565]" />
              
              {/* Card Content */}
              <div className="p-8 pt-10">
                <img 
                  src={card.icon} 
                  alt={card.title} 
                  className="w-10 h-10 mb-6 text-[#009565]" 
                />
                <H3 className="mb-3 text-lg font-bold text-gray-900 leading-snug">
                  {card.title}
                </H3>
                <P className="text-sm text-gray-600 leading-relaxed">
                  {card.description}
                </P>
              </div>
            </motion.div>
          ))}

        </motion.div>
      </div>
    </section>
  );
};

export default PhysicianFriendlyEHR;