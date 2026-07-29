import { motion } from "framer-motion";
import { H2, P } from "../../../styles/Typography";
import { ctaButtonClass } from "../../../styles/ctaButton";
import RoleBreadcrumb from "../../shared/RoleBreadcrumb";

const copyPad = "px-[40px] md:px-[60px] xl:px-[100px]";
const heroNavClearance = "pt-[72px] lg:pt-[80px]";

const HeroSec = () => {
  const easeOut = [0.4, 0, 0.2, 1] as const;

  return (
    <section className={`bg-white overflow-hidden ${heroNavClearance}`}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[420px] lg:min-h-[500px]">
        {/* Left: breadcrumb + copy */}
        <div className="flex flex-col min-w-0 bg-white relative z-20">
          <RoleBreadcrumb role="RECEPTIONIST" paddingClass={copyPad} />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className={`flex flex-1 flex-col justify-center ${copyPad} py-8 lg:py-10 gap-5 max-w-2xl`}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
              }}
            >
              <H2 className="text-[#00AA72] leading-[1.15]">
                Simplify Front Desk,
                Engage Patients
              </H2>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
              }}
            >
              <P className="text-[#141414]">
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

        {/* Right: receptionist image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: easeOut }}
          className="relative min-h-[280px] lg:min-h-full overflow-hidden"
        >
          <img
            src="/EHR-PMS/Receptionist/img.png"
            alt="Professional workspace"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSec;
