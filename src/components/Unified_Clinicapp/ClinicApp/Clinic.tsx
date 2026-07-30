 
import HWD from "../../shared/HWD"
// import FaqSection from "../../Banking&Finance/ProductKYC/FAQ"
import Advantage from "./Advantage"
import Benefits from "../Admin/Benefits"
import HeroSection from "./HeroSection"

import Testimonial from "../../home/TestimonialEHR"
import GridSecClinic from "./GridSecClinic"



const Clinic = () => {
  return (
    <div className="relative overflow-x-hidden">
      
      <HeroSection />
      <Testimonial />
      <Benefits />

        <Advantage />

       <GridSecClinic/>
        <HWD />      
    </div>
  );
};

export default Clinic
