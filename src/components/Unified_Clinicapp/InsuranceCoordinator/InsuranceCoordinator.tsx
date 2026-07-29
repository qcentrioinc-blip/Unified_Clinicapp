import Overview from "../Admin/Overview"
import FeaturePoint from "../Admin/FeaturePoint"
import FeatureHighlights from "../Nurse/FeatureHighlights"
import InformationGrid from "../Nurse/InformationGrid"
 
import Benefits from "./Benefits"
import FeatureGrid from "./FeatureGrid"
 

import HeroSec from "./HeroSec"
import Keywords from "./Keywords"
// import PointsSec from "./PointsSec"

export const InsuranceCoordinator = () => {
  return (
    <div>
        
        <HeroSec />
        <FeatureHighlights />
        <Benefits />
        {/* <FeatureShowcase /> */}
        
        {/* <PointsSec/> */}
      <FeatureGrid/>
      <Keywords/>
      <Overview/>
      <InformationGrid/>
       <FeaturePoint role="insuranceCoordinator" />

        {/* <FeaturePointInsuranceCoordinator /> */}
        
    </div>
  )
}
 