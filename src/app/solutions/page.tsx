"use client";

import React, { useEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedGradientButton from "@/components/animation/button";
import GradientCard from "@/components/animation/gradient";
import CTA from "@/components/cta";
import { useAppContext } from "@/context/AppContext";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

export default function Solutions() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mainSectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const missiongRef = useRef<HTMLParagraphElement>(null);
  const sectionCardsRef = useRef<HTMLDivElement>(null);
  const readyToBuildRef = useRef<HTMLDivElement>(null);
  const readyToBuilBtndRef = useRef<HTMLDivElement>(null);
  const readyToBuildHeadingRef = useRef<HTMLDivElement>(null);

  const { solutionsData, loading } = useAppContext();

  const fallbackData = {
    pageTitle: "Solutions",
    pageSubTitle:
      "Build the system.<br className='hidden md:block' /> Gain the leverage.",
    pageDescription:
      "Flume engineers the invisible layers—automation, data, and AI logic—that turn effort into exponential output. Explore the systems we craft and see how each one multiplies your team's speed.",
    heroBanner: [
      {
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "AI Workflow Engines Large-language and vision models embedded where they create real lift: routing tickets, summarising calls, predicting demand. Deployed on your infra, tuned to your data.",
        degree: "310",
        forGrid: "div1",
        icon: { asset: { url: "" } },
        order: "1",
      },
      {
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(33.34% 52.29% at 98.21% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Bespoke CRM Platforms Off-the-shelf CRMs bend your process to fit their limits. We build custom platforms that flex with your strategy—so your frontline always knows the next best move.",
        degree: "30",
        forGrid: "div2",
        icon: { asset: { url: "" } },
        order: "2",
      },
      {
        borderColorLeft: "rgb(56, 207, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(52.73% 38.96% at 0% 3.02%, rgba(56, 207, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "End-to-End Automation We map every repetitive step across teams, then build the logic that connects them. Approval chains, data entry, reporting—all automated behind clean interfaces—so people can focus on thinking, not clicking.",
        degree: "310",
        forGrid: "div3",
        icon: { asset: { url: "" } },
        order: "3",
      },
      {
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(95.19% 64.31% at 97% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Unified Data Dashboards Executive clarity in one glance. We pipe data from every corner of your stack into live visualisations that tell the full story—so leaders steer with fresh data, not lagging exports.",
        degree: "220",
        forGrid: "div4",
        icon: { asset: { url: "" } },
        order: "4",
      },
      {
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(83.62% 64.21% at -2.11% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Operations Tooling Scheduling, inventory, billing, compliance—we build the tools that keep daily operations smooth. Custom interfaces, smart alerts, and fail-safes prevent small errors from becoming expensive fires.",
        degree: "140",
        forGrid: "div5",
        icon: { asset: { url: "" } },
        order: "5",
      },
      {
        borderColorLeft: "rgb(56, 207, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(56, 207, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Real-Time Observability Metrics, logs, and traces—woven into a single pane. We instrument your systems to show exactly how they're performing, then build the alerts and runbooks that help you model them, turning uptime from a hope into a habit.",
        degree: "310",
        forGrid: "div6",
        icon: { asset: { url: "" } },
        order: "6",
      },
    ],
    readyTitle: "Ready to build leverage?",
    primaryButton: {
      text: "Start a Build",
      link: "/contact-us",
    },
  };

  // Use Sanity data or fallback
  const data = solutionsData || fallbackData;
  const heroBanner = data.heroBanner || [];

  function splitText() {
    if (!headingRef.current) return;
    const h = headingRef.current;
    const words = h.innerText.split(" ");
    let clutter = "";
    words.forEach((word, wIdx) => {
      word.split("").forEach((letter) => {
        clutter += `<span class="gainLeverage">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += " ";
      }
    });
    h.innerHTML = clutter;
  }

  const startAnimation = (tl: any) => {
    tl.to(missiongRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "circ.out",
      delay: 0.3,
      y: 0,
    });
    tl.to(".gainLeverage", {
      filter: "blur(0px)",
      opacity: 1,
      duration: 1,
      stagger: 0.04,
      ease: "power1.out",
    })
      .to(
        headingRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "circ.out",
        },
        "<"
      )
      .to(
        paragraphRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "circ.out",
          delay: 0.3,
        },
        "-=1.5"
      )
      .to(
        sectionCardsRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "circ.out",
          delay: 0.3,
        },
        "-=1"
      );
  };

  useEffect(() => {
    if (loading) return;

    const section = sectionRef.current;
    if (!section) return;
    splitText();

    gsap.set(
      [headingRef.current, paragraphRef.current, sectionCardsRef.current],
      {
        opacity: 0,
        y: 30,
      }
    );
    gsap.set(missiongRef.current, {
      opacity: 0,
      y: 30,
    });

    gsap.set(".gainLeverage ", {
      filter: "blur(8px)",
      opacity: 0,
    });

    const masterTimeline = gsap.timeline();

    ScrollTrigger.create({
      trigger: section,
      start: "top 38%",
      end: "bottom 0%",
      id: "gainLeverage ",
      onEnter: () => {
        startAnimation(masterTimeline);
        masterTimeline.restart();
      },
      onLeave: () => {
        masterTimeline.progress(1);
      },
    });

    gsap.set(readyToBuildRef.current, {
      opacity: 0,
    });

    gsap.set([readyToBuildHeadingRef.current, readyToBuilBtndRef.current], {
      opacity: 0,
      y: 20,
    });

    const readyToBuildTimeline = gsap.timeline();
    ScrollTrigger.create({
      trigger: sectionCardsRef.current,
      start: "top 15%",
      end: "bottom 5%",
      id: "readyToBuildRef",
      onEnter: () => {
        readyToBuildTimeline.to(readyToBuildRef.current, {
          opacity: 1,
          duration: 0.5,
        });
        readyToBuildTimeline
          .to(readyToBuildHeadingRef.current, {
            opacity: 1,
            duration: 0.5,
            y: 0,
          })
          .to(readyToBuilBtndRef.current, {
            opacity: 1,
            duration: 0.5,
            y: 0,
          });
      },
      onLeaveBack: () => {
        readyToBuildTimeline.to(readyToBuildRef.current, {
          opacity: 0,
          duration: 0.5,
        });
        readyToBuildTimeline
          .to(readyToBuildHeadingRef.current, {
            opacity: 0,
            duration: 0.5,
            y: 0,
          })
          .to(readyToBuilBtndRef.current, {
            opacity: 0,
            duration: 0.5,
            y: 0,
          });
      },
    });
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      masterTimeline.kill();
      readyToBuildTimeline.kill();
    };
  }, []);

  if (loading) {
    return (
      <>
        <div ref={mainSectionRef}>
          <section
            ref={sectionRef}
            className="w-full bg-[#0B0E13] text-white pt-36 px-6"
          >
            <div className="max-w-6xl mx-auto grid md:grid-cols-1 gap-12 items-center">
              <div className="text-center">
                <div className="text-[#38CFFF]">Loading solutions...</div>
              </div>
            </div>
          </section>
        </div>
        <CTA />
      </>
    );
  }

  return (
    <>
      <div ref={mainSectionRef}>
        <section
          ref={sectionRef}
          className="w-full bg-[#0B0E13] text-white pt-36 px-6"
        >
          <div className="max-w-6xl mx-auto grid md:grid-cols-1 gap-12 items-center">
            <div>
              <p
                ref={missiongRef}
                className="text-[18px] text-center text-[#38CFFF] font-[800] mb-2"
              >
                {data.pageTitle}
              </p>
              <h2
                ref={headingRef}
                className="text-3xl max-w-lg mx-auto text-center md:text-[56px] font-[400] text-[#F4F6F8] leading-tight mb-6"
              >
                <span dangerouslySetInnerHTML={{ __html: data.pageSubTitle }} />
              </h2>
              <p
                ref={paragraphRef}
                className="text-[20px] text-center sm:text-[28px] font-semibold text-[#B1BDD2] pb-8"
              >
                {data.pageDescription}
              </p>
            </div>
          </div>
        </section>
        <div className="py-4 sm:py-6 lg:py-8">
          <div className="container mx-auto sm:px-4">
            <div ref={sectionCardsRef} className="grid-wrapper px-6 md:px-0">
              {heroBanner
                .sort((a, b) => parseInt(a.order) - parseInt(b.order))
                .map((card, index) => (
                  <GradientCard
                    key={index}
                    icon={card.icon?.asset?.url || ""}
                    className={card.cardBG}
                    forGrid={card.forGrid}
                    degree={card.degree}
                    borderColorRight={card.borderColorRight}
                    borderColorLeft={card.borderColorLeft}
                    x={card.x || "0%"}
                    y={card.y || "0%"}
                    direction={"column"}
                    leftColor={card.borderColorLeft}
                  >
                    {card.content}
                  </GradientCard>
                ))}
            </div>
          </div>
        </div>
        <div
          ref={readyToBuildRef}
          className="flex justify-center flex-col items-center "
        >
          <h2
            ref={readyToBuildHeadingRef}
            className="text-[28px] text-white pb-8"
          >
            {data.readyTitle}
          </h2>
          <div ref={readyToBuilBtndRef}>
            <AnimatedGradientButton
              navigateTo="/contact-us"
              onClick={() => console.log("clicked")}
              borderColor={"#3D8BFF"}
              rippleColor={"#38CFFF"}
              text={data.primaryButton?.text || "Start a Build"}
              icon={<FaArrowRight className="text-[22px]" />}
            />
          </div>
        </div>
      </div>
      <CTA />
    </>
  );
}
