import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import MobileProductsDropdown from "./MobileProductsDropdown";
import MobileBuiltForDropdown from "./MobileBuiltForDropdown";
import { ctaButtonClass } from "../../../styles/ctaButton";

const MegaMenu = lazy(() => import("./MegaMenu"));
const BuiltForMenu = lazy(() => import("./BuiltForMenu"));

const EHRNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [megaMenuBuiltFor, setMegaMenuBuiltFor] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<null | "products" | "resources" | "builtfor">(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTouchRef = useRef(false);

  useEffect(() => {
    const onTouch = () => { isTouchRef.current = true; };
    const onMouse = () => { isTouchRef.current = false; };
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("mousemove", onMouse);
    return () => {
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  const handleCloseMenus = () => {
    timeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
      setMegaMenuBuiltFor(false);
    }, 80);
  };

  const handleKeepOpen = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const closeAllMenus = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setMegaMenuOpen(false);
    setMegaMenuBuiltFor(false);
  };

  const prefetchPhysicianImages = () => {
    ["/EHRIcons/PhysicianHero1.webp", "/EHRIcons/PhysicianHero2.webp"].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  };

  const prefetchAdminImages = () => {
    const img = new Image();
    img.src = "/EHRIcons/admin.webp";
  };

  const prefetchInsuranceCoordinatorImages = () => {
    ["/EHR-PMS/InsuranceCoordinator/Img1.png", "/EHR-PMS/InsuranceCoordinator/Img2.png"].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  };

  const prefetchReceptionistImages = () => {
    const img = new Image();
    img.src = "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000";
  };

  const prefetchNurseImages = () => {
    ["/EHR-PMS/Nurse/img1.webp", "/EHR-PMS/Nurse/img2.webp", "/EHR-PMS/Nurse/img3.webp", "/EHR-PMS/Nurse/img4.webp"].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  };

  const prefetchLongTermCareImages = () => {
    const img = new Image();
    img.src = "/BuiltFor/LongTermEHR.webp";
  };

  const prefetchHomeHealthcareImages = () => {
    const img = new Image();
    img.src = "/BuiltFor/HomeHealthcareEHR.webp";
  };

  const prefetchClinicsAndHospitalsImages = () => {
    const img = new Image();
    img.src = "/BuiltFor/ClinicsEHR.webp";
  };

  const handleToggleMenu = () => {
    setMenuOpen((prev) => {
      if (prev) setMobileDropdown(null);
      return !prev;
    });
  };

  const base = "";
  const navItems = [
    { name: "Solutions", path: `${base}/` },
    { name: "Pricing", path: `${base}/pricing` },
    { name: "Built for", path: `${base}/built-for` },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setIsScrolled(currentY > 30);
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollYRef = useRef(0);
  useEffect(() => {
    if (menuOpen) {
      scrollYRef.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
      window.scrollTo(0, scrollYRef.current);
    }
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      // Ignore clicks on the hamburger/X — it handles open/close itself
      if (hamburgerRef.current?.contains(target)) return;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setMenuOpen(false);
        setMobileDropdown(null);
      }
    };
    if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return createPortal(
    <>
      <nav
        onMouseLeave={handleCloseMenus}
        onMouseEnter={handleKeepOpen}
        className="hidden lg:flex justify-center fixed top-0 left-0 w-full z-[9999] pointer-events-none"
      >
        <div
          className={`bg-white/95 backdrop-blur-xl shadow-[0_8px_40px_rgba(15,23,42,0.12)] text-gray-900 flex items-center justify-between px-10 py-2 pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
            ${isScrolled
              ? "mt-0 w-full max-w-none rounded-none scale-100 border-0 border-b border-black/6"
              : "mt-3 w-[90%] max-w-8xl rounded-full scale-[0.98] border border-black/6"
            }`}
        >
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-1" onClick={closeAllMenus}>
              <div className="text-white flex justify-center items-center rounded-full text-[10px] font-light transition-all duration-300">
                <img className="h-full w-full" src="/QEHRLogo.svg" alt="Unified Clinicapp" />
              </div>
            </Link>

            <ul className="hidden lg:flex items-center gap-8 font-light font-quadran">
              {navItems.map((item) => (
                <li key={item.name}>
                  {item.name === "Solutions" && (
                    <div
                      className="relative"
                      onMouseEnter={() => {
                        if (isTouchRef.current) return;
                        handleKeepOpen();
                        setMegaMenuOpen(true);
                        setMegaMenuBuiltFor(false);
                        prefetchPhysicianImages();
                        prefetchAdminImages();
                        prefetchInsuranceCoordinatorImages();
                        prefetchReceptionistImages();
                        prefetchNurseImages();
                      }}
                      onClick={() => {
                        handleKeepOpen();
                        setMegaMenuOpen((prev) => !prev);
                        setMegaMenuBuiltFor(false);
                        prefetchPhysicianImages();
                        prefetchAdminImages();
                        prefetchInsuranceCoordinatorImages();
                        prefetchReceptionistImages();
                        prefetchNurseImages();
                      }}
                    >
                      <div className="flex items-center gap-1 cursor-pointer">
                        <button className="text-gray-900 text-[16px] cursor-pointer">Solutions</button>
                        <img src="/down.png" className={`w-4 h-4 relative top-[1.5px] transition-transform duration-300 ${megaMenuOpen ? "rotate-180" : "rotate-0"}`} alt="" />
                      </div>
                    </div>
                  )}

                  {item.name === "Built for" && (
                    <div
                      className="relative"
                      onMouseEnter={() => {
                        if (isTouchRef.current) return;
                        handleKeepOpen();
                        setMegaMenuBuiltFor(true);
                        setMegaMenuOpen(false);
                        prefetchLongTermCareImages();
                        prefetchHomeHealthcareImages();
                        prefetchClinicsAndHospitalsImages();
                      }}
                      onClick={() => {
                        handleKeepOpen();
                        setMegaMenuBuiltFor((prev) => !prev);
                        setMegaMenuOpen(false);
                      }}
                    >
                      <div className="flex items-center gap-1 cursor-pointer">
                        <button className="text-gray-900 text-[16px] cursor-pointer">Built For</button>
                        <img src="/down.png" className={`w-4 h-4 relative top-[1.5px] transition-transform duration-300 ${megaMenuBuiltFor ? "rotate-180" : "rotate-0"}`} alt="" />
                      </div>
                    </div>
                  )}

                  {item.name !== "Solutions" && item.name !== "Built for" && (
                    <Link
                      to={item.path}
                      onMouseEnter={closeAllMenus}
                      className="text-gray-900 text-[16px]"
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <button type="button" className={ctaButtonClass}>
              Connect
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile hamburger / close X */}
      <button
        ref={hamburgerRef}
        type="button"
        className="lg:hidden fixed top-4 right-4 z-[9999] flex flex-col justify-center items-center gap-[6px] w-10 h-10 bg-white/95 backdrop-blur-xl border border-black/6 shadow-[0_8px_40px_rgba(15,23,42,0.12)] rounded-full"
        onClick={handleToggleMenu}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span className={`block w-5 h-[2px] bg-black rounded transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[8px]" : ""}`} />
        <span className={`block w-5 h-[2px] bg-black rounded transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-[2px] bg-black rounded transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[8px]" : ""}`} />
      </button>

      <Suspense fallback={null}>
        {megaMenuOpen && (
          <MegaMenu
            isScrolled={isScrolled}
            handleKeepOpen={handleKeepOpen}
            handleCloseMenus={handleCloseMenus}
            prefetchPhysicianImages={prefetchPhysicianImages}
            prefetchAdminImages={prefetchAdminImages}
            prefetchInsuranceCoordinatorImages={prefetchInsuranceCoordinatorImages}
            prefetchReceptionistImages={prefetchReceptionistImages}
            prefetchNurseImages={prefetchNurseImages}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {megaMenuBuiltFor && (
          <BuiltForMenu
            isScrolled={isScrolled}
            handleKeepOpen={handleKeepOpen}
            handleCloseMenus={handleCloseMenus}
            prefetchLongTermCareImages={prefetchLongTermCareImages}
            prefetchHomeHealthcareImages={prefetchHomeHealthcareImages}
            prefetchClinicsAndHospitalsImages={prefetchClinicsAndHospitalsImages}
            onLinkClick={closeAllMenus}
          />
        )}
      </Suspense>

      <div
        ref={menuRef}
        className={`lg:hidden fixed top-0 right-0 h-full w-[80%] max-w-[320px] bg-white shadow-2xl z-[200] p-6 flex flex-col pb-20 transition-all duration-500 ease-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="mb-6">
          <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
            <div className="w-12 h-12 flex justify-center items-center rounded-full">
              <img className="h-10 w-full" src="/QEHRLogo2.svg" alt="Unified Clinicapp" />
            </div>
            <span className="font-quadran font-light text-gray-900">Unified Clinicapp</span>
          </Link>
        </div>

        <div className="flex scrollbar-hide flex-col gap-6 mt-4 overflow-y-auto max-h-[calc(100vh-250px)]">
          <MobileProductsDropdown
            mobileDropdown={mobileDropdown}
            setMobileDropdown={setMobileDropdown}
            setMenuOpen={setMenuOpen}
          />

          {navItems.map((item) =>
            item.name !== "Solutions" && item.name !== "Built for" ? (
              <div key={item.name} className="border-b border-gray-200 pb-3">
                <Link to={item.path} onClick={() => setMenuOpen(false)} className="text-gray-800 text-sm font-light block">
                  {item.name}
                </Link>
              </div>
            ) : null
          )}

          <MobileBuiltForDropdown
            mobileDropdown={mobileDropdown}
            setMobileDropdown={setMobileDropdown}
            setMenuOpen={setMenuOpen}
          />
        </div>

        <div className="mt-6 flex justify-start items-center gap-4">
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className={ctaButtonClass}
          >
            Contact Us
          </button>
        </div>
      </div>
    </>,
    document.body
  );
};

export default EHRNavbar;
