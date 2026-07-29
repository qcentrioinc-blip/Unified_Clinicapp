import { Navigate, useParams } from "react-router-dom";

/** Map legacy `/industries/ehr-and-pms/*` paths to canonical routes */
const LEGACY_MAP: Record<string, string> = {
  "": "/",
  "clinic-app": "/clinic-app",
  "contact-us": "/",
  "contactus": "/",
  "contactform": "/",
  "physician": "/physician",
  "admin": "/admin",
  "nurse": "/nurse",
  "receptionist": "/receptionist",
  "insurance-coordinator": "/insurance-coordinator",
  "pricing": "/pricing",
  "marketplace": "/marketplace",
  "platform": "/platform",
  "built-for": "/built-for",
};

export const LegacyEhrRedirect = () => {
  const { "*": rest } = useParams();
  const key = (rest ?? "").replace(/\/$/, "");
  const first = key.split("/")[0] ?? "";

  if (key.startsWith("built-for/")) {
    return <Navigate to={`/${key}`} replace />;
  }

  const target = LEGACY_MAP[key] ?? LEGACY_MAP[first];
  return <Navigate to={target ?? "/"} replace />;
};

export default LegacyEhrRedirect;
