import { Outlet } from "react-router-dom";
import EHRNavbar from "../components/Unified_Clinicapp/Navbar/EHRNavbar";

const EhrLayout = () => (
  <div className="min-h-screen flex flex-col">
    <EHRNavbar />
    <main className="flex-1">
      <Outlet />
    </main>
  </div>
);

export default EhrLayout;
