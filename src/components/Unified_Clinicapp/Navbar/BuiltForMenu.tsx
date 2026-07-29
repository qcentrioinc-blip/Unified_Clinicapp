import { Link } from "react-router-dom";
import { H3, H4, P } from "../../../styles/Typography";

interface BuiltForMenuProps {
    isScrolled: boolean;
    handleKeepOpen: () => void;
    handleCloseMenus: () => void;
    prefetchLongTermCareImages: () => void;
    prefetchHomeHealthcareImages: () => void;
    prefetchClinicsAndHospitalsImages: () => void;
    onLinkClick?: () => void;
}

const BuiltForMenu = ({
    isScrolled,
    handleKeepOpen,
    handleCloseMenus,
    prefetchLongTermCareImages,
    prefetchHomeHealthcareImages,
    prefetchClinicsAndHospitalsImages,
    onLinkClick,
}: BuiltForMenuProps) => {
    const base = '';

    const BuiltForItems = [
        {
            title: "Long Term Care",
            desc: "Streamline resident care, compliance, and billing for nursing facilities and senior living. ",
            path: `${base}/built-for/long-term-care`,
        },
        {
            title: "Home Healthcare",
            desc: "Empower field clinicians with mobile tools for documentation, scheduling, and visit-based billing. ",
            path: `${base}/built-for/home-healthcare`,
        },
        {
            title: "Clinics and Hospitals",
            desc: "Unify inpatient and outpatient workflows with scalable tools for any practice size. ",
            path: `${base}/built-for/clinics-and-hospitals`,
        },
    ];

    return (
        <div
            onMouseEnter={() => {
                handleKeepOpen();
            }}
            onMouseLeave={handleCloseMenus}
            className={`fixed left-1/2 -translate-x-1/2
bg-white px-24 pt-8 pb-6 shadow-xl z-[9998]
transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
${isScrolled
                    ? "top-[48px] w-full max-w-none rounded-none"
                    : "top-[64px] w-[90%] max-w-7xl rounded-xl"
                }`}
        >
            <H3>Built for Your Specialty</H3>
            <P className="text-gray-700 my-2">Discover how our unified platform adapts to your specific clinical and administrative workflows.</P>
            <hr className="border-gray-300 h-1 mb-2" />
            <div className="grid grid-cols-3 gap-y-2 gap-x-1">
                {BuiltForItems.map((item, index) => (
                    <Link
                        key={index}
                        to={item.path}
                        onClick={onLinkClick}
                        onMouseEnter={() => {
                            if (item.title === "Long Term Care") prefetchLongTermCareImages();
                            if (item.title === "Home Healthcare") prefetchHomeHealthcareImages();
                            if (item.title === "Clinics and Hospitals") prefetchClinicsAndHospitalsImages();
                        }}
                        className="block cursor-pointer pointer-events-auto p-2 rounded-lg transition-colors"
                    >
                        <H4 className=" text-gray-900">{item.title}</H4>
                        <P className="text-gray-600">{item.desc}</P>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default BuiltForMenu;
