import { useRef } from "react";
import CareIcon from "/BuiltFor/analytics.svg";
import ComplianceIcon from "/BuiltFor/team.svg";
import BillingIcon from "/BuiltFor/database-management.svg";
import { H2, H3, P } from "../../styles/Typography";
import { motion, useInView, type Variants } from "framer-motion";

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

// Simple fade for the paragraph
const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } 
  },
};

// Container variants for the card grid
const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3, // Waits slightly for heading/paragraph to start
    },
  },
};

// Smooth Card Animation Variants (Fade and Gentle Lift)
const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 70, 
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const WhyQnest = () => {
  // Reference for the section to detect when it enters the viewport
  const sectionRef = useRef(null);
  
  // Triggers once when the section is 10% into the viewport
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  const headingText = "Challenges in Long-Term Care";
  const Para = "Challenges in Long-Term Care, including fragmented care coordination, regulatory compliance burdens, and complex billing management systems. These issues can lead to inconsistent care plans, communication gaps, increased errors, and staff workload.";
  
  const cards = [
    {
      icon: CareIcon,
      title: "Fragmented Care Coordination",
      description:
        "Disconnected teams lead to inconsistent care plans and communication gaps for residents. Disconnected teams lead to",
    },
    {
      icon: ComplianceIcon,
      title: "Regulatory Compliance Burden",
      description:
        "Manual tracking and reporting for MDS and audits increase errors and staff workload. Disconnected teams lead to",
    },
    {
      icon: BillingIcon,
      title: "Complex Billing Management System",
      description:
        "Navigating Medicare, Medicaid, and private insurance billing is time-consuming and prone to delays. Disconnected teams lead",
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
    <section ref={sectionRef} className="relative w-full py-10">
      <div className="max-w-full px-[40px] md:px-[60px] xl:px-[160px]">
        
        {/* Heading */}
        <H2 className="mb-4 text-[#009565] text-center overflow-hidden">
          <motion.span
            className="inline-block"
            variants={floatContainerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {splitHeading}
          </motion.span>
        </H2>
        
        {/* Paragraph */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeVariants}
        >
          <P className="mb-10 text-center mx-auto max-w-2xl">
            {Para}
          </P>
        </motion.div>

        {/* Card Grid Container */}
        <motion.div 
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={gridVariants}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="relative border border-gray-100 bg-[#F9F9F9]"
            >
              {/* Top Border */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-[#009565]" />
              
              {/* Content */}
              <div className="p-8 mt-2">
                <img 
                  src={card.icon} 
                  alt={card.title} 
                  className="w-10 h-10 mb-6" 
                />
                <H3 className="mb-3">
                  {card.title}
                </H3>
                <P>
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

export default WhyQnest;