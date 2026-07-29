import { Link, useParams } from "react-router-dom";
import BuiltForIntro from "./BuiltForIntro";
import GradientCardsSection from "./GradientCards";
import SplitFeature from "./SplitFeature";
import TextSec from "./TextSec";
import TitleSecEHR from "./TitleSecEHR";
import EHRNew from "./EHRNew";

const VALID_TYPES = ["long-term-care", "home-healthcare", "clinics-and-hospitals"];

export const BuiltFor = () => {
  const { builtForType } = useParams<{ builtForType: string }>();

  if (builtForType && !VALID_TYPES.includes(builtForType)) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Page Not Found</h1>
        <p className="text-gray-600 mb-6">The Built-For page you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          to="/"
          className="px-6 py-3 bg-[#00AA72] text-white rounded-lg hover:bg-[#1a3a54] transition-colors"
        >
          Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div id="landingpage">
        <TitleSecEHR />
      </div>
      <TextSec />
      <EHRNew />
      <BuiltForIntro />
      <GradientCardsSection />
      <SplitFeature />
    </div>
  );
};

export default BuiltFor;
