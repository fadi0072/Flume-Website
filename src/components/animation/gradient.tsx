"use client";
import React, { useRef, useState } from "react";
import { GradientCardProps } from "@/utils/interfaces/animationt";

const GradientCard: React.FC<GradientCardProps> = ({ icon, borderColorRight, heading, borderColorLeft, degree, children, className, forGrid, depth = "100", leftColor = "#0D4599", rightColor = "#0B0E13", x = "180", y = "180", order=0, direction }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={wrapperRef}
      className={`group p-[1px] relative ${order === 1 ? "order-1 sm:order-none" : "order-2 sm:order-none"} rounded-[24px] relative w-full h-full overflow-hidden transition-all duration-300 ${forGrid}`}
      style={{ background: `linear-gradient(${degree}deg,${borderColorLeft} 0%, ${borderColorRight} ${depth}%)`, }}>
      <div className={` p-8  w-full h-full  rounded-[24px]  transition-all duration-200 px-6 flex gap-3 justify-between sm:gap-0   ${(heading || direction === 'column') ? "flex-col" : "flex-row"}  sm:flex-col`}
        style={{
          background: className,
        }}
      >
        {/* Dark overlay using mix-blend-mode */}
        <div className="absolute inset-0 z-0 bg-black/40 mix-blend-multiply pointer-events-none" />
        {icon && (
          <div className="relative mb-4 sm:mb-8">
            <div className="w-[60px] h-[60px] sm:w-[100px] sm:h-[100px]">
              <img src={icon} alt="" />
            </div>
          </div>
        )}
        {heading && <h3 className="relative  text-[#F4F6F8] text-[20px] sm:text-[28px] font-[700] sm:mb-2">{heading}</h3>}
        <div className="relative z-10 text-[#F4F6F8] text-[18px] font-[300]">{children}</div>
        <img src="./dots.png"  className="absolute w-full h-full opacity-30" alt="" />
      </div>
    </div>
  );
};

export default GradientCard;
