import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import EhrLayout from "./layouts/EhrLayout";
import HomePage from "./pages/HomePage";
import LegacyEhrRedirect from "./routes/Redirect";
import FontLoader from "./components/shared/FontLoader";

const Physician = lazy(() => import("./components/Unified_Clinicapp/Physician/Physician"));
const Admin = lazy(() => import("./components/Unified_Clinicapp/Admin/Admin"));
const Clinic = lazy(() => import("./components/Unified_Clinicapp/ClinicApp/Clinic"));
const Pricing = lazy(() =>
  import("./components/Unified_Clinicapp/Pricing/Pricing").then((m) => ({ default: m.Pricing }))
);
const Nurse = lazy(() =>
  import("./components/Unified_Clinicapp/Nurse/Nurse").then((m) => ({ default: m.Nurse }))
);
const Receptionist = lazy(() =>
  import("./components/Unified_Clinicapp/Receptionist/Receptionist").then((m) => ({
    default: m.Receptionist,
  }))
);
const InsuranceCoordinator = lazy(() =>
  import("./components/Unified_Clinicapp/InsuranceCoordinator/InsuranceCoordinator").then((m) => ({
    default: m.InsuranceCoordinator,
  }))
);
const BuiltFor = lazy(() =>
  import("./components/Unified_Clinicapp/BuiltFor/BuiltFor").then((m) => ({ default: m.BuiltFor }))
);

const Loading = () => (
  <div className="h-screen w-full flex items-center justify-center text-[#00AA72]">Loading…</div>
);

const App = () => (
  <>
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<EhrLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/physician" element={<Physician />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/nurse" element={<Nurse />} />
          <Route path="/receptionist" element={<Receptionist />} />
          <Route path="/insurance-coordinator" element={<InsuranceCoordinator />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/clinic-app" element={<Clinic />} />
          <Route path="/built-for" element={<Navigate to="/built-for/long-term-care" replace />} />
          <Route path="/built-for/:builtForType" element={<BuiltFor />} />
        </Route>

        <Route path="/industries/ehr-and-pms" element={<Navigate to="/" replace />} />
        <Route path="/industries/ehr-and-pms/*" element={<LegacyEhrRedirect />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>

    <ToastContainer position="bottom-right" style={{ marginBottom: "45px" }} />
    <FontLoader />
  </>
);

export default App;
