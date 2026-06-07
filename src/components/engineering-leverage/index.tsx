"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lottie from "lottie-react";
import AnimatedGradientButton from "../animation/button";
import { useAppContext } from "@/context/AppContext";
import aboutUs2 from "../../../public/Lottie/about-us-2.json";
import "./style.css";

export default function EngineerLeverage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [animationData, setAnimationData] = useState<any>(null);
  const { aboutUsData, loading } = useAppContext();

  useEffect(() => {
    setIsMounted(true);
    return () => {
      setIsMounted(false);
    };
  }, []);

  // Fallback data
  const fallbackData = {
    engineeringLeverage: [
      {
        _id: "default-1",
        title: "Let's engineer your leverage.",
        primaryButton: {
          text: "Talk to an Engineer",
          link: "/contact-us",
        },
        pageAnimation: {
          asset: {
            url: "",
          },
        },
        order: "1",
      },
    ],
  };

  const data = aboutUsData || fallbackData;
  const leverageData =
    data.engineeringLeverage?.[0] || fallbackData.engineeringLeverage[0];

  // Fetch animation data from Sanity URL
  useEffect(() => {
    if (leverageData?.pageAnimation?.asset?.url) {
      fetch(leverageData.pageAnimation.asset.url)
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to fetch animation");
          }
          return response.json();
        })
        .then((animationData) => {
          setAnimationData(animationData);
        })
        .catch((error) => {
          console.error("Error fetching animation:", error);
          // Fall back to local animation if Sanity animation fails
          setAnimationData(aboutUs2);
        });
    } else {
      // Use local animation as fallback
      setAnimationData(aboutUs2);
    }
  }, [leverageData]);

  function splitText() {
    if (!headingRef.current) return;
    const h = headingRef.current;
    const words = h.innerText.split(" ");
    let clutter = "";
    words.forEach((word, wIdx) => {
      word.split("").forEach((letter) => {
        clutter += `<span class="leverage">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += " ";
      }
    });
    h.innerHTML = clutter;
  }

  const startAnimation = (tl: any) => {
    tl.to(sectionRef.current, {
      opacity: 1,
      duration: 0.5,
      ease: "circ.out",
      delay: 0.5,
      y: 0,
    });
    tl.to(".leverage", {
      filter: "blur(0px)",
      opacity: 1,
      duration: 1.2,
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
        buttonRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "circ.out",
        },
        "-=1"
      );
    tl.to(
      imageRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "circ.out",
      },
      "-=1"
    );
  };

  useEffect(() => {
    if (!isMounted) return;

    const section = sectionRef.current;
    if (!section) return;

    splitText();

    gsap.set([headingRef.current, buttonRef.current, imageRef.current], {
      opacity: 0,
      y: 30,
    });

    gsap.set(sectionRef.current, {
      opacity: 0,
    });

    gsap.set(".leverage ", {
      filter: "blur(8px)",
      opacity: 0,
    });

    const masterTimeline2 = gsap.timeline();

    ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      end: "bottom 60%",
      id: "leverageAbout ",
      onEnter: () => {
        startAnimation(masterTimeline2);
        masterTimeline2.restart();
      },
      onEnterBack: () => {
        gsap.to(sectionRef.current, {
          opacity: 1,
          duration: 0.5,
        });
      },
      onLeave: () => {
        masterTimeline2.progress(1);
      },
      onLeaveBack: () => {
        masterTimeline2.progress(1);
        gsap.to(sectionRef.current, {
          opacity: 0,
          duration: 0.5,
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      masterTimeline2.kill();
    };
  }, [isMounted, leverageData.title]);

  if (loading) {
    return (
      <section className="w-full px-6 py-12">
        <div className="max-w-7xl mx-auto rounded-2xl">
          <div
            className="p-[1px] rounded-[24px] relative w-full h-full overflow-hidden transition-all duration-300"
            style={{
              background: `linear-gradient(150deg,#38CFFF8e 0%, #1E2634 100%)`,
            }}
          >
            <div
              style={{
                background:
                  "radial-gradient(76.19% 229.55% at 21.88% -156.2%, #38CFFF 0%, #0B0E13 100%)",
              }}
              className="rounded-[24px] overflow-hidden p-8 md:p-12 md:pb-3 flex flex-col md:flex-row items-center justify-between gap-8"
            >
              <div className="text-white">Loading...</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="w-full px-6 py-12">
      <div className="max-w-7xl mx-auto rounded-2xl">
        <div
          className={`group p-[1px] rounded-[24px] relative w-full h-full overflow-hidden transition-all duration-300`}
          style={{
            background: `linear-gradient(150deg,#38CFFF8e 0%, #1E2634 100%)`,
          }}
        >
          <div
            style={{
              background:
                "radial-gradient(76.19% 229.55% at 21.88% -156.2%, #38CFFF 0%, #0B0E13 100%)",
            }}
            className="rounded-[24px] overflow-hidden p-8 md:p-12 md:pb-3 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="md:text-left">
              <h2
                ref={headingRef}
                className="text-[#F4F6F8] text-3xl md:text-[86px] font-[600] leading-tight mb-12"
              >
                {leverageData.title}
              </h2>
              <div
                ref={buttonRef}
                className="flex justify-start flex-col items-start"
              >
                <AnimatedGradientButton
                  navigateTo={leverageData.primaryButton?.link || "/contact-us"}
                  onClick={() => console.log("clicked")}
                  borderColor={"#3D8BFF"}
                  rippleColor={"#38CFFF"}
                  text={
                    leverageData.primaryButton?.text || "Talk to an Engineer"
                  }
                  icon={<img src="/send-message.svg" alt="" />}
                />
              </div>
            </div>
            <div ref={imageRef} className="flex justify-center md:justify-end">
              <Lottie
                animationData={animationData}
                className="sm:w-[450px]"
                loop={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
