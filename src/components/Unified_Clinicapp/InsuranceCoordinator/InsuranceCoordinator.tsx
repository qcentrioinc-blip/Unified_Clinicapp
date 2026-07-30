import Overview from "./Overview"
import FeaturePoint from "../Admin/FeaturePoint"
 
import FeatureGrid from "./FeatureGrid"
import SectorGlobeGrid from "./SectorGlobeGrid"

import HeroSec from "./HeroSec"
import Benefits from "./Benefits"
import Pillar from "./Pillar"

export const InsuranceCoordinator = () => {
  return (
    <div>
        
        <HeroSec />
        <Pillar/>
        <Benefits />
      <FeatureGrid/>
      <SectorGlobeGrid />
      <Overview/> 
       <FeaturePoint role="insuranceCoordinator" />

        
    </div>
  )
}
 