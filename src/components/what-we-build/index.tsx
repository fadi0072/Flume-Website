import React, { useRef, useEffect, useState } from "react";
import GradientCard from "../animation/gradient";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedGradientButton from "../animation/button";
import { FaArrowRight } from "react-icons/fa";
import "./style.css";
import { useAppContext } from "@/context/AppContext";

gsap.registerPlugin(ScrollTrigger);

interface BuildCategory {
  _key: string | null;
  borderColorLeft: string;
  borderColorRight: string;
  cardBG: string;
  content: string;
  degree: string;
  depth: string | null;
  forGrid: string;
  icon: {
    asset: {
      _id: string;
      url: string;
    };
  };
  order: string;
  x: string | null;
  y: string | null;
}

interface WhatWeBuildData {
  _id: string;
  _type: string;
  title: string;
  subtitle: string;
  description: string;
  buildCategories: BuildCategory[];
}

interface IProps {
  setIsSection7OrFinalInView?: (value: boolean) => void;
}

const WhatWeBuild: React.FC<IProps> = ({ setIsSection7OrFinalInView }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const btnRefs = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const { mainPageData } = useAppContext();

  const whatWeBuildData: WhatWeBuildData = mainPageData?.whatWeBuild?.[0] || {
    _id: "default-id",
    _type: "whatWeBuild",
    title: "What We Build",
    subtitle: "What We Build",
    description:
      "Flume builds the systems that power operational clarity, intelligent automation, and internal scale — tailored to how your business actually works.",
    buildCategories: [
      {
        _key: "default-1",
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "AI Monitoring & Triggers Surface insights and power actions using real-time data and pattern detection.",
        degree: "310",
        depth: null,
        forGrid: "div1",
        icon: {
          asset: {
            _id: "default-icon-1",
            url: "",
          },
        },
        order: "1",
        x: null,
        y: null,
      },
      {
        _key: "default-2",
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(49.08% 80.68% at 9.38% 100%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Automation Infrastructure Logic-based automations reduce busywork and move faster than manual ops.",
        degree: "310",
        depth: null,
        forGrid: "div2",
        icon: {
          asset: {
            _id: "default-icon-2",
            url: "",
          },
        },
        order: "2",
        x: null,
        y: null,
      },
      {
        _key: "default-3",
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Custom Integrations Connect your internal stack across CRMs, databases, APIs, and proprietary tools.",
        degree: "310",
        depth: null,
        forGrid: "div3",
        icon: {
          asset: {
            _id: "default-icon-3",
            url: "",
          },
        },
        order: "3",
        x: null,
        y: null,
      },
      {
        _key: "default-4",
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(95.19% 64.31% at 97% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Internal Platforms Unified tools that streamline workflows across roles, teams, and systems.",
        degree: "310",
        depth: null,
        forGrid: "div4",
        icon: {
          asset: {
            _id: "default-icon-4",
            url: "",
          },
        },
        order: "4",
        x: null,
        y: null,
      },
      {
        _key: "default-5",
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(83.62% 64.21% at -2.11% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Dashboards & Reporting Real-time visibility and performance insight across your internal processes.",
        degree: "310",
        depth: null,
        forGrid: "div5",
        icon: {
          asset: {
            _id: "default-icon-5",
            url: "",
          },
        },
        order: "5",
        x: null,
        y: null,
      },
      {
        _key: "default-6",
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(51.77% 64.82% at 100% -10.11%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, rgb(30, 38, 52) 0%, rgb(11, 14, 19) 100%)",
        content:
          "Role-Based Access Systems Control visibility, permissions, and flows across every function in your org.",
        degree: "310",
        depth: null,
        forGrid: "div6",
        icon: {
          asset: {
            _id: "default-icon-6",
            url: "",
          },
        },
        order: "6",
        x: null,
        y: null,
      },
    ],
  };

  useEffect(() => {
    setIsMounted(true);
    return () => {
      setIsMounted(false);
    };
  }, []);

  function splitText() {
    if (!headingRef.current) return;
    const h = headingRef.current;
    const words = h.innerText.split(" ");
    let clutter = "";
    words.forEach((word, wIdx) => {
      word.split("").forEach((letter) => {
        clutter += `<span class="headingRefchar2">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += " ";
      }
    });
    h.innerHTML = clutter;
  }

  function animateChars() {
    return gsap.from(".headingRefchar2", {
      filter: "blur(8px)",
      opacity: 0,
      duration: 0.5,
      ease: "power1.out",
      stagger: {
        each: 0.03,
        from: "start",
      },
    });
  }

  const startAnimations = (tl: any) => {
    gsap.set([sectionRef.current], {
      opacity: 1,
      duration: 0.5,
    });
    gsap.set(headingRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: "circ.out",
    });

    tl.to(".headingRefchar2", {
      filter: "blur(0px)",
      opacity: 1,
      duration: 1.2,
      stagger: 0.04,
      ease: "power1.out",
    });
    tl.to(
      paragraphRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.2,
        ease: "circ.out",
      },
      "-=0.3"
    )
      .to(
        cardRefs.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          delay: 0.3,
          ease: "circ.out",
          stagger: 0.3,
        },
        "join"
      )
      .to(
        btnRefs.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "circ.out",
          stagger: 0.1,
        },
        "join"
      );
  };

  useEffect(() => {
    if (!isMounted) return;
    const section = sectionRef.current;
    if (!section) return;

    splitText();
    gsap.set(".headingRefchar2", {
      filter: "blur(8px)",
      opacity: 0,
    });
    const masterTimeline = gsap.timeline({ paused: true });

    gsap.set(
      [
        headingRef.current,
        paragraphRef.current,
        btnRefs.current,
        ...cardRefs.current,
      ],
      {
        opacity: 0,
        y: 30,
      }
    );
    gsap.set([sectionRef.current], {
      opacity: 0,
    });

    ScrollTrigger.create({
      trigger: section,
      start: "top 30%",
      end: "bottom bottom",
      id: "whatbuild",
      onEnter: () => {
        startAnimations(masterTimeline);
        masterTimeline.progress(0).play();
      },
      onEnterBack: () => {
        if (setIsSection7OrFinalInView) {
          setIsSection7OrFinalInView(true);
        }
        masterTimeline.play();
      },
      onLeave: () => {
        if (setIsSection7OrFinalInView) {
          setIsSection7OrFinalInView(false);
        }
        masterTimeline.progress(1);
      },
      onLeaveBack: () => {
        masterTimeline.progress(1);
        gsap.to([sectionRef.current], {
          opacity: 0,
          duration: 1,
        });
        gsap.to(
          [
            headingRef.current,
            paragraphRef.current,
            btnRefs.current,
            ...cardRefs.current,
          ],
          {
            opacity: 0,
            y: 30,
            duration: 0.6,
          }
        );
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isMounted]);

  // Store card refs in an array
  const addToCardRefs = (el: HTMLDivElement | null) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="w-full z-150 py-10 px-2 ">
      <div className="container mx-auto sm:px-4">
        <h1
          ref={headingRef}
          className="text-center text-[#F4F6F8] text-[40px] sm:text-[56px] font-normal pb-2"
        >
          {whatWeBuildData.title}
        </h1>
        <p
          ref={paragraphRef}
          className="text-[#B1BDD2] sm:max-w-3/4 mx-auto text-center text-[20px] sm:text-[28px] font-semibold"
        >
          {whatWeBuildData.description}
        </p>
      </div>
      <div ref={addToCardRefs} className="py-4 sm:py-6 lg:py-8">
        <div className="container mx-auto sm:px-4">
          <div className="main-grid-wrapper">
            {whatWeBuildData.buildCategories
              .sort((a, b) => parseInt(a.order) - parseInt(b.order))
              .map((category, index) => (
                <GradientCard
                  key={category._key || index}
                  icon={category.icon.asset.url}
                  className={category.cardBG}
                  forGrid={category.forGrid}
                  degree={category.degree}
                  borderColorRight={category.borderColorRight}
                  borderColorLeft={category.borderColorLeft}
                  x={category.x || "0%"}
                  y={category.y || "0%"}
                  leftColor={category.borderColorLeft}
                  order={category.borderColorLeft ? 2 : 1}
                >
                  {category.content}
                </GradientCard>
              ))}
          </div>
        </div>
      </div>
      <div ref={btnRefs} className="flex justify-center ">
        <AnimatedGradientButton
          navigateTo="/contact-us"
          onClick={() => console.log("clicked")}
          borderColor={"#3D8BFF"}
          rippleColor={"#38CFFF"}
          text="Start a Conversion"
          icon={<FaArrowRight />}
        />
      </div>
    </section>
  );
};

export default WhatWeBuild;
