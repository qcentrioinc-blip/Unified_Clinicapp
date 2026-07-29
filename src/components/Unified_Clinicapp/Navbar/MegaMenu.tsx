import { Link } from "react-router-dom";
import { H3, H4, P } from "../../../styles/Typography";

interface MegaMenuProps {
    isScrolled: boolean;
    handleKeepOpen: () => void;
    handleCloseMenus: () => void;
    prefetchPhysicianImages: () => void;
    prefetchAdminImages: () => void;
    prefetchInsuranceCoordinatorImages: () => void;
    prefetchReceptionistImages: () => void;
    prefetchNurseImages: () => void;
}

const MegaMenu = ({ isScrolled, handleKeepOpen, handleCloseMenus, prefetchPhysicianImages, prefetchAdminImages, prefetchInsuranceCoordinatorImages, prefetchReceptionistImages, prefetchNurseImages }: MegaMenuProps) => {
    const base = '';

    const megaMenuItems = [
        {
            title: "Physician",
            desc: "Tools for faster, smarter clinical decisions. ",
            path: `${base}/physician`,
        },
        {
            title: "Admin",
            desc: "Complete control over operations and revenue. ",
            path: `${base}/admin`,
        },
        {
            title: "Insurance Coordinator",
            desc: "Accelerate claims and maximize reimbursements. ",
            path: `${base}/insurance-coordinator`,
        },
        {
            title: "Receptionist",
            desc: "Streamline front desk and patient flow. ",
            path: `${base}/receptionist`,
        },
        {
            title: "Nurse",
            desc: "Efficient documentation and care coordination",
            path: `${base}/nurse`,
        },
    ];

    return (
        <div
            onMouseEnter={() => { handleKeepOpen(); }}
            onMouseLeave={handleCloseMenus}
            className={`fixed left-1/2 -translate-x-1/2 font-quadran
bg-white px-24 pt-8 pb-6 shadow-xl z-[9998]
transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
${isScrolled
                    ? "top-[48px] w-full max-w-none rounded-none"
                    : "top-[64px] w-[90%] max-w-7xl rounded-xl"
                }`}
        >
            <H3>Unified EHR & Practice Management</H3>
            <P className="text-gray-700  my-2">One platform for clinical and administrative excellence.</P>
            <hr className="border-gray-300 h-1 mb-2" />
            <div className="grid grid-cols-3 gap-y-2 gap-x-4">
                {megaMenuItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <Link
                            to={item.path}
                            onClick={handleCloseMenus}
                            onMouseEnter={() => {
                                if (item.title === "Physician") {
                                    prefetchPhysicianImages();
                                }
                                if (item.title === "Admin") {
                                    prefetchAdminImages();
                                }
                                if (item.title === "Insurance Coordinator") {
                                    prefetchInsuranceCoordinatorImages();
                                }
                                if (item.title === "Receptionist") {
                                    prefetchReceptionistImages();
                                }
                                if (item.title === "Nurse") {
                                    prefetchNurseImages();
                                }
                            }}
                            className="flex flex-col items-start gap-1 hover:opacity-70 transition-opacity"
                        >
                            <H4 className="  text-gray-900">{item.title}</H4>
                            <P className="text-gray-600 ">{item.desc}</P>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MegaMenu;
