import AdminHeroSection from "./AdminHerosection"
import Benefits from "./Benefits"
import FeaturePoint from "./FeaturePoint"
import OurWork from "./OurWork"
import Overview from "./Overview"
import GridSec from "./GridSec"

const Admin = () => {
  return (
    <div>
      <AdminHeroSection />
      <GridSec />
      <Benefits />
      <FeaturePoint role="admin" />
      <Overview />
      <OurWork />
    </div>
  )
}

export default Admin
