'use client';

import React from 'react';
import { H2, P } from '../../../styles/Typography';
import { ctaButtonClass } from '../../../styles/ctaButton';
import RoleBreadcrumb from '../../shared/RoleBreadcrumb';

const heroNavClearance = 'pt-[72px] lg:pt-[80px]';
const copyPad = 'px-[40px] md:px-[60px] xl:px-[160px]';

const AdminHeroSection: React.FC = () => {
  return (
    <section className={`relative w-full bg-white ${heroNavClearance}`}>
      {/* Full width on mobile/tablet; desktop width unchanged */}
      <div className="w-full xl:w-[60%] relative z-30">
        <RoleBreadcrumb role="ADMIN" paddingClass={copyPad} />
      </div>

      {/* ===== Stacked layout (mobile only) ===== */}
      <div className={`md:hidden ${copyPad} pt-6 pb-10 flex flex-col items-center text-center gap-5`}>
        <H2 className="text-[#00AA72] w-full uppercase leading-tight tracking-tight">
          Streamline Administrative Workflow
        </H2>
        <P className="max-w-2xl">
          Streamline scheduling, billing, and reporting from one powerful
          dashboard. Simplify daily tasks and boost efficiency.
        </P>
        <button type="button" className={ctaButtonClass}>
          GET STARTED
        </button>
        <div className="w-full h-[240px] flex items-center justify-center">
          <img
            src="/EHRIcons/Admin.png"
            alt="Admin Hero"
            className="w-full h-full max-h-[240px] object-contain"
            loading="eager"
          />
        </div>
      </div>

      {/* ===== Tablet (md–lg): full-width row — left text, right image ===== */}
      <div className={`hidden md:flex xl:hidden ${copyPad} py-8 items-center gap-8`}>
        <div className="w-1/2 flex flex-col justify-center gap-5">
          <H2 className="text-[#00AA72] uppercase leading-tight tracking-tight">
            Streamline Administrative
            <br />
            Workflow
          </H2>

          <P className="max-w-sm">
            Streamline scheduling, billing, and reporting from one powerful
            dashboard. Simplify daily tasks and boost efficiency.
          </P>

          <button type="button" className={ctaButtonClass}>
            GET STARTED
          </button>
        </div>

        <div className="w-1/2 flex items-start justify-center self-start -mt-4">
          <img
            src="/EHRIcons/Admin.png"
            alt="Admin Hero"
            className="w-full max-h-[300px] object-contain object-top"
            loading="eager"
          />
        </div>
      </div>

      {/* ===== Desktop composition (xl+) — unchanged ===== */}
      <div className="relative min-h-[460px] hidden xl:block">
        <div className="absolute top-[-60px] right-0 xl:right-20 w-[48%] h-[540px] z-40">
          <img
            src="/EHRIcons/Admin.png"
            alt="Admin Hero"
            className="w-full h-full object-contain"
            loading="eager"
          />
        </div>

        <div
          className={`relative z-20 ${copyPad} py-8 xl:w-2/3 flex flex-col justify-center gap-5 min-h-[460px]`}
        >
          <H2 className="text-[#00AA72] uppercase leading-tight tracking-tight">
            Streamline Administrative
            <br />
            Workflow
          </H2>

          <P className="max-w-sm">
            Streamline scheduling, billing, and reporting from one powerful
            dashboard. Simplify daily tasks and boost efficiency.
          </P>

          <button type="button" className={ctaButtonClass}>
            GET STARTED
          </button>
        </div>
      </div>
    </section>
  );
};

export default AdminHeroSection;
