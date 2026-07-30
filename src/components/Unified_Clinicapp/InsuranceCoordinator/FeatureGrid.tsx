import { H3, H4 } from "../../../styles/Typography";
import { motion } from "framer-motion";
import { ctaButtonClass } from "../../../styles/ctaButton";

const FeatureGrid = () => {
  return (
    <section className="relative w-full dark:bg-[#141414] bg-white">
      <div className="px-[40px] md:px-[60px] xl:px-[160px] py-10 font-quadran text-[#1a1a1a]">
        <div className="flex flex-col gap-6 lg:flex-row">

          {/* LEFT — tall green panel (was right / image) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              relative flex flex-col justify-between
              rounded-[20px] bg-[#00AA72]
              p-6 md:p-8
              min-h-[360px] md:min-h-[450px] lg:min-h-[570px]
              flex-1
            "
          >
            <H3 className="leading-tight text-white max-w-md">
              Transform Your Claims Workflow
            </H3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="
                flex w-full flex-col justify-between gap-6
                rounded-[20px] bg-white
                p-6 md:p-8
                min-h-[180px] md:min-h-[220px]
              "
            >
              <p className="text-lg font-quicksand text-[18px] font-bold leading-snug text-gray-900 md:text-xl uppercase">
                See how our integrated system transforms your claims workflow.
              </p>

              <button type="button" className={ctaButtonClass}>
                Get Demo
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT — title card + numbered cards (was left) */}
          <div className="flex flex-col gap-6 flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="
                flex flex-col justify-center
                rounded-[20px] bg-[#f2f4f4]
                px-6 py-6 md:px-8 md:py-8
                min-h-[260px] md:min-h-[346px]
              "
            >
              <H3 className="mb-6 leading-tight text-[#00AA72]">
                Solve Core Revenue Cycle Challenges
              </H3>
              <p className="text-[#141414] text-[18px] font-quicksand leading-relaxed max-w-xl">
                Our platform directly targets the major inefficiencies that delay
                payments and increase administrative costs for insurance teams.
              </p>
            </motion.div>

            <div className="flex flex-col gap-6 md:flex-row">
              {/* Card 1 — pale cyan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="
                  flex flex-col gap-3
                  rounded-[20px] bg-[#d7e4e4]
                  px-6 py-6
                  flex-1
                  hover:-translate-y-1 transition-transform
                "
              >
                <span className="text-2xl font-bold text-[#141414]">1</span>
                <H4 className="text-[#141414]">Reduced Denials</H4>
                <p className="font-quicksand text-[18px] text-[#141414]">
                  Automated claim scrubbing and accurate coding cut denial rates
                  dramatically.
                </p>
              </motion.div>

              {/* Card 2 — green */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="
                  flex flex-col gap-3
                  rounded-[20px] bg-[#00AA72]
                  px-6 py-6
                  flex-1
                  hover:-translate-y-1 transition-transform
                "
              >
                <span className="text-2xl font-bold text-[#141414]">2</span>
                <H4 className="text-[#141414]">Faster Payments</H4>
                <p className="font-quicksand text-[18px] text-[#141414]">
                  Streamlined submission and real-time tracking accelerate
                  reimbursement cycles.
                </p>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
