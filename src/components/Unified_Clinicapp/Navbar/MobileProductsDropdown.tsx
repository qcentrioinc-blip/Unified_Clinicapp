import { Link } from "react-router-dom";
import { H3, P } from "../../../styles/Typography";

interface MobileProductsDropdownProps {
    mobileDropdown: null | "products" | "resources" | "builtfor";
    setMobileDropdown: (value: null | "products" | "resources" | "builtfor") => void;
    setMenuOpen: (value: boolean) => void;
}

const MobileProductsDropdown = ({ mobileDropdown, setMobileDropdown, setMenuOpen }: MobileProductsDropdownProps) => {
    const base = '';

    const megaMenuItems = [
        {
            title: "Physician",
            desc: "Tools for faster, smarter clinical decisions.",
            path: `${base}/physician`,
        },
        {
            title: "Admin",
            desc: "Complete control over operations and revenue.",
            path: `${base}/admin`,
        },
        {
            title: "Insurance Coordinator",
            desc: "Accelerate claims and maximize reimbursements.",
            path: `${base}/insurance-coordinator`,
        },
        {
            title: "Receptionist",
            desc: "Streamline front desk and patient flow.",
            path: `${base}/receptionist`,
        },
        {
            title: "Nurse",
            desc: "Efficient documentation and care coordination",
            path: `${base}/nurse`,
        },
    ];

    return (
        <div className="border-b border-gray-200 pb-3">
            <button onClick={() => {
                setMobileDropdown(mobileDropdown === "products" ? null : "products");
            }} className="w-full text-left flex justify-between items-center  text-gray-800 text-sm font-light cursor-pointer">
                Solutions
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`w-5 h-5 transition-transform duration-300 ${mobileDropdown === "products" ? "rotate-180" : ""}`}>
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </button>
            {mobileDropdown === "products" && (
                <div className="mt-3 pl-3 space-y-4">
                    {megaMenuItems.map((item, index) => (
                        <Link key={index} to={item.path} onClick={() => setMenuOpen(false)} className="flex gap-3 items-start py-2">
                            <div>
                                <H3 className="">{item.title}</H3>
                                <P className="text-gray-600">{item.desc}</P>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MobileProductsDropdown;
