import { useRef } from "react";
import CareIcon from "/BuiltFor/analytics.svg";
import ComplianceIcon from "/BuiltFor/team.svg";
import BillingIcon from "/BuiltFor/database-management.svg";
import { H2, H3, P } from "../../../styles/Typography";
import { motion, useInView, type Variants } from "framer-motion";

// Character float animation for the heading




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

const GridSec = () => {
  // Reference for the section to detect when it enters the viewport
  const sectionRef = useRef(null);
  
  // Triggers once when the section is 10% into the viewport
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  const headingText = "Our Four Pillars of Unified Practice Management ";
  
  const cards = [
    {
      icon: CareIcon,
      title: "Fragmented Care Coordination",
      description:
        "Disconnected teams lead to inconsistent care plans and communication gaps for residents. Disconnected teams lead to inconsistent care plans and communication gaps for residents.",
    },
    {
      icon: ComplianceIcon,
      title: "Regulatory Compliance Burden",
      description:
        "Manual tracking and reporting for MDS and audits increase errors and staff workload. Disconnected teams lead to inconsistent care plans and communication gaps for residents.",
    },
    {
      icon: BillingIcon,
      title: "Complex Billing Management System",
      description:
        "Navigating Medicare, Medicaid, and private insurance billing is time-consuming and prone to delays. Disconnected teams lead to inconsistent care plans and communication gaps for residents.",
    },
  ];

  

  return (
    <section ref={sectionRef} className="relative w-full pt-10">
      <div className="max-w-full px-[40px] md:px-[60px] xl:px-[160px]">
        
        {/* Heading */}
        <H2 className="mb-6 text-black text-left overflow-hidden max-w-md">
          
           {headingText}
        </H2>
        
        {/* Paragraph */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeVariants}
        >
          
        </motion.div>

        {/* Card Grid Container */}
        <motion.div 
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={gridVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 lg:gap-6 xl:gap-8"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="relative min-w-0 border border-gray-100 bg-[#F9F9F9]"
            >
              {/* Top Border */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-[#009565]" />
              
              {/* Content */}
              <div className="p-5 md:p-5 lg:p-6 xl:p-8 mt-2">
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

export default GridSec;