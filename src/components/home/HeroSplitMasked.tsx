import { H2, P } from "../../styles/Typography";
import { ctaButtonClass } from "../../styles/ctaButton";

const HeroSplitMasked = () => {
  return (  
    <>
      <section className="w-full bg-[#F5F5F5]   py-10   ">
        <div className="px-[40px] md:px-[60px] xl:px-[160px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT CONTENT */}
          <div className="space-y-6">
            <H2 className="text-[#00AA72] ">
              The Proven Impact for Modern Practices
            </H2>

            <P className=" max-w-md ">
              Unified Clinicapp is engineered for the realities of daily healthcare delivery. By integrating clinical, administrative, and patient workflows onto a single platform, we eliminate the friction of juggling multiple systems. Unified Clinicapp is engineered for the realities of daily healthcare delivery. By integrating clinical, administrative, and patient workflows onto a single platform, we eliminate the friction of juggling multiple systems.
            </P>

            <P className=  "max-w-md ">
              Our solution directly translates into measurable outcomes: faster patient throughput, reduced administrative burden, and a stronger financial foundation, all while enhancing the quality of care. 
            </P>

            <button type="button" className={ctaButtonClass}>
              See How
            </button>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex justify-center  ">

            {/* MASKED IMAGE */}
            <img
              src="/EHRIcons/SplitMaskedImage.svg"
              alt="Hero visual"
              className="w-[180px] sm:w-[240px] md:w-[280px] lg:w-[400px]"
              loading="lazy"
            />

          </div>


        </div>
      </section>
    </>
  );
};

export default HeroSplitMasked;
