import AdminHeroSection from "./AdminHerosection"
import Benefits from "./Benefits"
// import FeatureBlockSec from "./FeatureBlock"
import FeaturePoint from "./FeaturePoint"
import OurWork from "./OurWork"
// import { featureblockContent } from "../Physician/featureblockContent"
import Overview from "./Overview"
import GridSec from "./GridSec"

const Admin = () => {
  return (
    <div>
        
      <AdminHeroSection/>
      <GridSec/>
       <Benefits />
        <FeaturePoint role="admin" />
        <Overview/>

        <OurWork/>
        {/* <FeatureBlockSec content={featureblockContent.admin} /> */}
       {/*  */}
    </div>
  )
}

export default Admin
   