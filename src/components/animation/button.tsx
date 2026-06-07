"use client";
import { ButtonProps } from "@/utils/interfaces/button";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";

const AnimatedGradientButton: React.FC<ButtonProps> = ({
  onClick,
  text,
  icon,
  className = "",
  leftColor = "#2A72DD",
  rightColor = "#1E2634",
  borderColor = "#B1BDD2",
  rippleColor = "#B1BDD280",
  wrapperBorder = "rounded-[42px]",
  navigateTo,
  isActive= false
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [gradientPos, setGradientPos] = useState({ x: "50%", y: "50%" });
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const rippleIdRef = useRef(0);
  const router = useRouter();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setGradientPos({ x: `${x}%`, y: `${y}%` });
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setGradientPos({ x: "50%", y: "50%" });
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = rippleIdRef.current++;

    setRipples((prev) => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
    if (navigateTo) {
      router.push(navigateTo);
    }
  };

  const shadowColor = isHovering ? (leftColor + "90") : "rgba(30,38,52,0.5)";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`sm:py-[1.5px]! sm:px-[1.5px]! w-full sm:w-auto ${wrapperBorder} transition-all duration-300`}
      style={{
        background: isHovering
          ? `radial-gradient(circle at ${gradientPos.x} ${gradientPos.y}, ${borderColor}, ${rightColor})`
          : "linear-gradient(270deg, #59729B 0%, #1E2634 100%)",
        boxShadow: `0 0 20px 2px ${shadowColor}`,
      }}
    >
      <button
        onClick={handleClick}
        ref={btnRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`${className} relative text-white py-[14px] px-[20px]  w-full sm:w-auto     rounded-[40px] text-lg  flex justify-center gap-[10px] items-center cursor-pointer font-bold overflow-hidden z-0 transition-all duration-300`}
        style={{
          background: (isHovering || isActive)
            ? `radial-gradient(circle at ${gradientPos.x} ${gradientPos.y}, ${leftColor}, ${rightColor})`
            : "linear-gradient(to left, #1F2937, #18181B)",
        }}
      >
        <span className={`relative z-10 flex items-center  ${wrapperBorder ? "gap-[16px]" : "gap-[10px]"}`}>{text} {icon}</span>
        <div className="absolute inset-0 z-0 pointer-events-none rounded-[40px]">
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              className="absolute w-20 h-20 rounded-full animate-ripple"
              style={{
                top: ripple.y - 40,
                left: ripple.x - 40,
                backgroundColor: rippleColor,
                opacity: 0.6,
                filter: "blur(10px)",
              }}
            />
          ))}
        </div>
      </button>
    </div>
  );
};

export default AnimatedGradientButton;
