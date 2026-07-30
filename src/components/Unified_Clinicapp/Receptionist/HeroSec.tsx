import { motion } from "framer-motion";
import { H1, P } from "../../../styles/Typography";
import { ctaButtonClass } from "../../../styles/ctaButton";
import RoleBreadcrumb from "../../shared/RoleBreadcrumb";

const heroNavClearance = "pt-[72px] lg:pt-[80px]";
const copyPad = "px-[40px] md:px-[60px] xl:px-[160px]";

const HeroSec = () => {
  const easeOut = [0.4, 0, 0.2, 1] as const;

  return (
    <section className={`relative w-full bg-white ${heroNavClearance}`}>
      <div className="w-full xl:w-[58%] relative z-30">
        <RoleBreadcrumb role="RECEPTIONIST" paddingClass={copyPad} />
      </div>

      {/* ===== Stacked layout (< xl): tablet image, no overlay ===== */}
      <div className={`xl:hidden ${copyPad} pt-6 pb-10 flex flex-col items-center text-center gap-5`}>
        <H1 className="text-[#00AA72] leading-[1.15]">
          Simplify Front Desk, Engage Patients
        </H1>
        <P className="text-[#141414] max-w-md">
          Manage patient flow, check-ins, and communication from one intuitive
          dashboard. Reduce wait times and streamline every front desk task.
        </P>
        <button type="button" className={ctaButtonClass}>
          See How
        </button>
        <div className="w-full h-[240px] md:h-[280px] overflow-hidden">
          <img
            src="/EHR-PMS/Receptionist/img_tab.png"
            alt="Professional workspace"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      {/* ===== XL desktop composition (unchanged overlay layout) ===== */}
      <div className={`relative ${copyPad} pb-10 min-h-[630px] hidden xl:block`}>
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: easeOut }}
          className="absolute z-20 top-[-60px] left-[40px] right-[40px] md:left-[60px] md:right-[60px] xl:left-[160px] xl:right-[160px] bottom-10 overflow-hidden"
        >
          <img
            src="/EHR-PMS/Receptionist/img.png"
            alt="Professional workspace"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="relative z-20 w-full sm:w-[520px] md:w-[560px] xl:w-[620px] bg-white p-6 sm:p-8 xl:p-10 flex flex-col justify-center gap-5"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
            }}
          >
            <H1 className="text-[#00AA72] leading-[1.15]">
              Simplify Front Desk,
              Engage Patients
            </H1>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
            }}
          >
            <P className="text-[#141414] max-w-md">
              Manage patient flow, check-ins, and communication from one intuitive
              dashboard. Reduce wait times and streamline every front desk task.
            </P>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
            }}
          >
            <button type="button" className={ctaButtonClass}>
              See How
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSec;
