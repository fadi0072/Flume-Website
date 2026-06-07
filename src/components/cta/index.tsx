"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedGradientButton from "../animation/button";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";

interface CTAProps {
  className?: string;
}

const CTA: React.FC<CTAProps> = ({ className = "" }) => {
  const [isHovering, setIsHovering] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLParagraphElement>(null);
  const infraRef = useRef<HTMLUListElement>(null);
  const btn1Ref = useRef<HTMLDivElement>(null);
  const btn2Ref = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const { footerData, loading } = useAppContext();

  useEffect(() => {
    setIsMounted(true);
    return () => {
      setIsMounted(false);
    };
  }, []);

  const fallbackData = {
    footerTitle:
      "Let's replace the mess with custom infrastructure that makes your team feel ",
    footerSubTitle: "10x lighter.",
    footerTaglines: [
      "Infrastructure-first.",
      "Automation-ready.",
      "AI-powered.",
      "Leverage built in.",
    ],
    conversionButton: {
      text: "Start a Conversion",
      link: "/contact-us",
    },
    seeWorkButton: {
      text: "See Our Work",
      link: "/solutions",
    },
  };

  const data = footerData || fallbackData;
  const taglines = data.footerTaglines || [];

  useEffect(() => {
    if (!isMounted) return;
    const section = sectionRef.current;
    if (!section) return;

    gsap.set(
      [headingRef.current, infraRef.current, btn1Ref.current, btn2Ref.current],
      {
        opacity: 0,
        y: 120,
      }
    );

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
        id: "footer",
      },
    });
    tl.to(sectionRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.5,
    });
    tl.to(headingRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.5,
    });
    tl.to(infraRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.5,
    });
    tl.to(
      btn1Ref.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
      },
      "btn"
    );
    tl.to(
      btn2Ref.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
      },
      "btn"
    );
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isMounted]);

  if (loading) {
    return (
      <div className="relative">
        <div
          className={`mt-5 md:mt-26 rounded-3xl bg-[#0B0E13] z-[150] border rounded-tr-3xl rounded-tl-3xl`}
        >
          <div
            className={`text-white py-10 rounded-3xl mx-auto ${className}`}
            style={{
              background:
                "radial-gradient(101.24% 89.51% at 50% 0%, #1E2634 0%, rgba(11, 14, 19, 0.00) 100%)",
            }}
          >
            <div className="container mx-auto">
              <div className="text-center text-white">Loading...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="relative">
        {isHovering && <div className="afterEffect" />}
        <div
          ref={sectionRef}
          className={`mt-5 md:mt-26 ${isHovering && "card-glow"} rounded-3xl bg-[#0B0E13] z-[150] border rounded-tr-3xl rounded-tl-3xl transition-all duration-500"`}
        >
          <div
            className={`text-white py-10 rounded-3xl mx-auto ${className}`}
            style={{
              background:
                "radial-gradient(101.24% 89.51% at 50% 0%, #1E2634 0%, rgba(11, 14, 19, 0.00) 100%)",
            }}
          >
            <div className="container mx-auto">
              <div className="text-center ">
                <div className="mx-auto mb-4">
                  <p
                    ref={headingRef}
                    className="text-[32px] md:text-5xl text-gray-300 leading-[36px] md:leading-[56px] mb-2 md:max-w-[72%] mx-auto"
                  >
                    {data.footerTitle}
                    <span className="text-[#38CFFF] font-normal mb-0 block">
                      {data.footerSubTitle}
                    </span>
                  </p>
                </div>

                <ul
                  ref={infraRef}
                  className="flex flex-wrap justify-center text-2xl md:text-[32px] font-bold mt-2 mb-4"
                >
                  {taglines.map((tagline, index) => (
                    <React.Fragment key={index}>
                      <li className="block w-full items-center sm:flex sm:w-fit">
                        {tagline}
                      </li>
                      {index < taglines.length - 1 && (
                        <span className="text-[#38CFFF] font-bold px-4 md:text-[40px]">
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </ul>

                <div className="flex flex-col justify-center items-center pt-8">
                  <div
                    ref={btn1Ref}
                    className="flex justify-center items-center w-[98%] sm:w-auto"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  >
                    <AnimatedGradientButton
                      navigateTo="/contact-us"
                      borderColor={"#3D8BFF"}
                      rippleColor={"#38CFFF"}
                      onClick={() => console.log("clicked")}
                      wrapperBorder="rounded-[102px]"
                      className="sm:py-[38px] sm:px-[76px] rounded-[100px] text-lg sm:text-[48px]"
                      text={data.conversionButton?.text || "Start a Conversion"}
                      icon={<FaArrowRight className="mt-2" />}
                    />
                  </div>
                  <div
                    ref={btn2Ref}
                    className="px-4 py-5 rounded-[30px] inline-flex justify-center items-center gap-2.5"
                  >
                    <button
                      onClick={() => router.push("/solutions")}
                      className="text-center cursor-pointer flex justify-center gap-3 rounded-[30px] items-center px-8 py-5 text-white hover:bg-[#1E2634]! transition-colors duration-300 text-lg font-bold font-['Plus_Jakarta_Sans'] leading-snug"
                    >
                      {data.seeWorkButton?.text || "See Our Work"}
                      <FaArrowRight className="text-[22px]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CTA;
