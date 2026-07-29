import { Link } from "react-router-dom";
import { useState } from "react";

type RoleBreadcrumbProps = {
  role: string;
  /** Horizontal padding — should match the hero copy padding so text aligns with title */
  paddingClass?: string;
  className?: string;
};

/**
 * Green role breadcrumb: EHR AND PMS • UNIFIED CLINICAPP • {ROLE}
 * - EHR AND PMS      : plain text, not clickable
 * - UNIFIED CLINICAPP: Link → /
 * - Role              : plain text; hovering shows "You are already in {role}" tooltip
 */
const RoleBreadcrumb = ({
  role,
  paddingClass = "px-[40px] md:px-[60px] xl:px-[100px]",
  className = "",
}: RoleBreadcrumbProps) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <nav
      aria-label="Breadcrumb"
      className={`bg-[#00AA72] text-white uppercase tracking-[0.06em] text-[11px] sm:text-[12px] md:text-[13px] font-quadran font-light py-5 w-full ${paddingClass} ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-y-1 list-none m-0 p-0">
        {/* EHR AND PMS — plain, not clickable */}
        <li className="whitespace-nowrap opacity-90 select-none">EHR AND PMS</li>

        <li className="mx-1.5 sm:mx-2 opacity-75 select-none" aria-hidden>•</li>

        {/* UNIFIED CLINICAPP — navigates home */}
        <li className="whitespace-nowrap">
          <Link
            to="/"
            className="hover:underline hover:brightness-110 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            UNIFIED CLINICAPP
          </Link>
        </li>

        <li className="mx-1.5 sm:mx-2 opacity-75 select-none" aria-hidden>•</li>

        {/* Role — current page, tooltip on hover */}
        <li
          className="relative whitespace-nowrap font-semibold cursor-default"
          aria-current="page"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          {role}

          {showTooltip && (
            <span
              role="tooltip"
              className="
                pointer-events-none
                absolute left-1/2 -translate-x-1/2 top-full mt-2
                whitespace-nowrap
                bg-white text-[#141414] normal-case tracking-normal
                text-[11px] font-normal font-quadran
                px-3 py-1.5 rounded shadow-md
                z-50
              "
            >
              You are already in{" "}
              {role
                .toLowerCase()
                .split(" ")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ")}
            </span>
          )}
        </li>
      </ol>
    </nav>
  );
};

export default RoleBreadcrumb;
