"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAppContext } from "@/context/AppContext";
import { useWindowSize } from "../animation";

gsap.registerPlugin(ScrollTrigger);

export default function FlumeProcess() {
  const [isClient, setIsClient] = useState(false);
  const { aboutUsData, loading } = useAppContext();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const iconsRef = useRef<HTMLDivElement[]>([]);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { width: windowWidth } = useWindowSize();

  // Fallback data
  const fallbackData = {
    aboutUsProcessTitle: "The Flume Process",
    aboutUsProcess: [
      {
        _id: "default-1",
        title: "Discover",
        description:
          "Deep-dive workshops map goals, constraints, and hidden friction.",
        icon: {
          asset: {
            url: "",
          },
        },
      },
      {
        _id: "default-2",
        title: "Architect",
        description:
          "Low-code prototypes and diagrams show exactly how the system will flow.",
        icon: {
          asset: {
            url: "",
          },
        },
      },
      {
        _id: "default-3",
        title: "Build",
        description:
          "Small, senior squads ship production code with test coverage and telemetry.",
        icon: {
          asset: {
            url: "",
          },
        },
      },
      {
        _id: "default-4",
        title: "Evolve",
        description:
          "We iterate on data, usage, and performance to keep leverage compounding.",
        icon: {
          asset: {
            url: "",
          },
        },
      },
    ],
  };

  // Use Sanity data or fallback
  const processData = aboutUsData || fallbackData;
  const processSteps = processData.aboutUsProcess || [];
  const processTitle = processData.aboutUsProcessTitle || "The Flume Process";

  const startAnimation = (tl: gsap.core.Timeline) => {
    tl.to(sectionRef.current, {
      opacity: 1,
      duration: 0.5,
      ease: "circ.out",
      y: 0,
    });

    tl.to(
      ".flumeProcess",
      {
        filter: "blur(0px)",
        opacity: 1,
        duration: 1.2,
        stagger: 0.04,
        ease: "power1.out",
      },
      "<"
    ).to(
      headingRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "circ.out",
      },
      "<"
    );
  };

  useLayoutEffect(() => {
    if (!isClient) return;

    gsap.set(".flumeProcess", {
      filter: "blur(8px)",
      opacity: 0,
    });

    gsap.set(headingRef.current, {
      opacity: 0,
    });

    const timeline = gsap.timeline();

    const ctx = gsap.context(() => {
      const totalSteps = processSteps.length;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 20%",
          end: `+=${totalSteps * 500}`,
          scrub: true,
          pin: windowWidth >= 768,
          onEnter: () => {
            startAnimation(timeline);
            timeline.restart();
          },
          onLeaveBack: () => {
            gsap.set([sectionRef.current, headingRef.current], {
              opacity: 0,
              duration: 0.5,
            });
          },
        },
      });

      tl.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: totalSteps, ease: "power3.inOut" }
      );

      stepsRef.current.forEach((el, i) => {
        tl.fromTo(
          el,
          { autoAlpha: 0, y: 80 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "<+=0.4"
        );

        if (iconsRef.current[i]) {
          tl.fromTo(
            iconsRef.current[i],
            { scale: 0.5 },
            {
              scale: 1,
              duration: 0.5,
              ease: "back.out(1.7)",
            },
            "<"
          );
        }
      });
    });

    return () => {
      ctx.revert();
      timeline.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isClient, processSteps.length, windowWidth]);

  if (!isClient) return null;

  if (loading) {
    return (
      <section className="w-full bg-[#0B0E13]">
        <div className="max-w-7xl mx-auto text-center px-6 py-16">
          <div className="text-[#F4F6F8]">Loading process...</div>
        </div>
      </section>
    );
  }

  const renderSplitHeading = () =>
    processTitle.split(" ").map((word, wIdx) => (
      <span key={wIdx}>
        {word.split("").map((letter, lIdx) => (
          <span key={lIdx} className="flumeProcess inline-block">
            {letter}
          </span>
        ))}
        &nbsp;
      </span>
    ));

  return (
    <section className="w-full bg-[#0B0E13]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto text-center px-6 py-16">
        <h2
          ref={headingRef}
          className="text-[#F4F6F8] text-3xl md:text-[56px] font-[400] mb-16 leading-tight"
        >
          {renderSplitHeading()}
        </h2>
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 md:gap-6">
          <div
            ref={lineRef}
            className="hidden md:block absolute top-[33%] left-0 right-0 h-[10px] bg-gradient-to-r from-transparent via-[#1E2634] to-transparent z-0 scale-x-0"
          />

          {processSteps.map((step, idx) => (
            <div
              key={step._id || idx}
              ref={(el) => {
                if (el) stepsRef.current[idx] = el;
              }}
              className="relative z-10 flex flex-col items-center text-center max-w-[260px] opacity-0"
            >
              <div
                ref={(el) => {
                  if (el) iconsRef.current[idx] = el;
                }}
                className="relative w-[200px] h-[200px] flex items-center justify-center mb-4 rounded-full transition-all duration-500"
              >
                {step.icon?.asset?.url ? (
                  <Image
                    src={step.icon.asset.url}
                    alt={step.title}
                    width={200}
                    height={200}
                    className="relative z-10"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-700 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">{step.title}</span>
                  </div>
                )}
              </div>
              <h3 className="text-[#F4F6F8] text-[28px] sm:text-[32px] font-bold">
                {step.title}
              </h3>
              <p className="text-[#F4F6F8] text-[18px] sm:text-[20px] mt-2 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
