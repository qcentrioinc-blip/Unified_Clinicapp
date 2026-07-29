import Brief from "./Brief"
// import FeatureBlockSec from "../Admin/FeatureBlock"
// import GridSecClinic from "../ClinicApp/GridSecClinic"
import Accordion from "./Accordion"
import Comparison from "./Comparison"
// import CTAEHR from "./CTAEHR" 
// import { featureblockContent } from "./featureblockContent"
// import FeatureCards from "./FeaturesCard"
import ImageGridEHR from "./ImageGridEHR"
import Outcomes from "./Outcomes"
import PhysicianFriendlyEHR from "./PhysicianFriendlyEHR"
import PhysicianHeroSection from "./PhysicianHeroSection"
import PillarsGrid from "./PillarsGrid"
 
 

const Physician = () => {
  return (
   <>
   
<PhysicianHeroSection/>
<PhysicianFriendlyEHR/>
<ImageGridEHR/> 
<PillarsGrid/>
<Brief/>
<Accordion/>
<Comparison/>
{/* <GridSecClinic/>
<CTAEHR/> */}
 
<Outcomes/>
{/* <FeatureCards/> */}
{/*  */}

   </>
  )
}

export default Physician
