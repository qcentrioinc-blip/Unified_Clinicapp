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
      {/* Breadcrumb — in normal flow, 70% wide on desktop, fully clickable */}
      <div className="w-full lg:w-[60%] relative z-30">
        <RoleBreadcrumb role="ADMIN" paddingClass={copyPad} />
      </div>

      {/* Body: copy + image */}
      <div className="relative min-h-[460px]">
        {/* Image — absolute, overlaps upward behind breadcrumb area */}
        <div className="absolute top-[-60px] right-0 lg:right-20 w-[48%] h-[540px] hidden lg:block z-40">
          <img
            src="/EHRIcons/Admin.png"
            alt="Admin Hero"
            className="w-full h-full object-contain"
            loading="eager"
          />
        </div>

        {/* Left copy */}
        <div className={`relative z-20 ${copyPad} py-8 lg:w-1/2 flex flex-col justify-center gap-5 min-h-[460px]`}>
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
        </div>

        {/* Mobile image */}
        <div className="lg:hidden w-full h-[280px] relative flex items-center justify-center">
          <img
            src="/EHRIcons/Admin.png"
            alt="Admin Hero"
            className="w-full max-h-[220px] object-contain"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
};

export default AdminHeroSection;
