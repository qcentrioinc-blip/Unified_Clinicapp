import Overview from "../Admin/Overview"
import FeatureHighlights from "../Nurse/FeatureHighlights"
import InformationGrid from "../Nurse/InformationGrid"
import FeatureCards from "./FeatureCards"
import HeroSec from "./HeroSec"
// import { Image } from "./Image"
import ImageWithCards from "./ImageWithCards"
import InfoWithImage from "./InfoWithImage"
import NewSection from "./NewSection"
import Pillar from "./Pillar"

export const Receptionist = () => {
  return (
    <div>
        
        <HeroSec/>
        <Overview/>
        <FeatureCards/>
        <NewSection/>
        <InfoWithImage/>
        <InformationGrid/>
        {/* <Image/> */}
        <ImageWithCards/>
        <Pillar/>
        <FeatureHighlights/>
        

        
    </div>
  )
}
