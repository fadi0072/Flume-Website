"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lottie from "lottie-react";
import GradientCard from "@/components/animation/gradient";
import { useAppContext } from "@/context/AppContext";
import FlumeProcess from "@/components/about-us-process";
import EngineerLeverage from "@/components/engineering-leverage";
import CTA from "@/components/cta";
import aboutUs1 from "../../../public/Lottie/about-us.json";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

export default function AboutUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const missiongRef = useRef<HTMLParagraphElement>(null);
  const ourDiffSectionRef = useRef<HTMLDivElement>(null);
  const ourDiffSectionheadingRef = useRef<HTMLHeadingElement>(null);
  const ourDiffSectionCardsRef = useRef<HTMLDivElement>(null);

  const { aboutUsData, loading } = useAppContext();
  const [animationData, setAnimationData] = useState<any>(null);

  const fallbackData = {
    pageTitle: "Mission",
    pageSubTitle: "Engineering the unseen.",
    pageDescription:
      "The best software isn't another tab—it's the infrastructure humming beneath every decision. Flume exists to design and deliver those unseen layers so ambitious teams can scale without friction.",
    ourDifferenceTitle: "Our Difference",
    ourDifference: [
      {
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "We start at the foundation—data models, event pipelines, and permissions—long before UI polish. With a solid base, features grow instead of collapse.",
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
          "All code ships as composable services. Need a new feature or connector? Snap it in—no rewrites, no hidden coupling.",
        degree: "30",
        forGrid: "div2",
        icon: { asset: { url: "" } },
        order: "2",
      },
      {
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(95.19% 64.31% at 97% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Two-week prototypes. Production-ready in weeks, not months. Clean CI, robust tests, and observability baked in.",
        degree: "220",
        forGrid: "div3",
        icon: { asset: { url: "" } },
        order: "3",
      },
      {
        borderColorLeft: "rgb(61, 139, 255)",
        borderColorRight: "rgba(30, 38, 52, 1)",
        cardBG:
          "radial-gradient(83.62% 64.21% at -2.11% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%, #0B0E13 100%)",
        content:
          "Your repo, your infra, your data. We hand over documentation, access, and a roadmap so your team remains in control.",
        degree: "140",
        forGrid: "div4",
        icon: { asset: { url: "" } },
        order: "4",
      },
    ],
  };

  const data = aboutUsData || fallbackData;

  useEffect(() => {
    if (aboutUsData?.pageAnimation?.asset?.url) {
      fetch(aboutUsData.pageAnimation.asset.url)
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
          setAnimationData(aboutUs1);
        });
    } else {
      // Use local animation as fallback
      setAnimationData(aboutUs1);
    }
  }, [aboutUsData]);

  function splitText() {
    if (!headingRef.current) return;
    const h = headingRef.current;
    const words = h.innerText.split(" ");
    let clutter = "";
    words.forEach((word, wIdx) => {
      word.split("").forEach((letter) => {
        clutter += `<span class="engineering">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += " ";
      }
    });
    h.innerHTML = clutter;
  }

  function splitHeadingOurDiff() {
    if (!ourDiffSectionheadingRef.current) return;
    const h = ourDiffSectionheadingRef.current;
    const words = h.innerText.split(" ");
    let clutter = "";
    words.forEach((word, wIdx) => {
      word.split("").forEach((letter) => {
        clutter += `<span class="ourDiff">${letter}</span>`;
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
    tl.to(".engineering", {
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
        imageRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "circ.out",
          delay: 0.3,
        },
        "-=1.5"
      );
  };

  const ourDiffSectionAnimation = (tl: any) => {
    tl.to(ourDiffSectionRef.current, {
      opacity: 1,
      duration: 0.5,
    });
    tl.to(".ourDiff", {
      filter: "blur(0px)",
      opacity: 1,
      duration: 1.2,
      stagger: 0.04,
      ease: "power1.out",
    })
      .to(
        ourDiffSectionheadingRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "circ.out",
        },
        "<"
      )
      .to(
        ourDiffSectionCardsRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "circ.out",
          delay: 0.3,
        },
        "-=1.5"
      );
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    splitText();

    gsap.set([headingRef.current, paragraphRef.current, imageRef.current], {
      opacity: 0,
      y: 30,
    });
    gsap.set(missiongRef.current, {
      opacity: 0,
      y: 30,
    });

    gsap.set(".engineering ", {
      filter: "blur(8px)",
      opacity: 0,
    });

    const masterTimeline = gsap.timeline();

    ScrollTrigger.create({
      trigger: section,
      start: "top 38%",
      end: "bottom 40%",
      id: "engineering ",
      onUpdate: (self) => {
        const progress = self.progress;
        if (progress > 0.9) {
          if (gsap.getProperty(sectionRef.current, "opacity") !== 0) {
            gsap.to(sectionRef.current, {
              opacity: 0,
              duration: 0.2,
            });
          }
        } else {
          if (gsap.getProperty(sectionRef.current, "opacity") !== 1) {
            gsap.to(sectionRef.current, {
              opacity: 1,
              duration: 0.2,
            });
          }
        }
      },
      onEnter: () => {
        startAnimation(masterTimeline);
        masterTimeline.restart();
      },
      onEnterBack: () => {
        masterTimeline.restart();
      },
      onLeave: () => {
        masterTimeline.progress(1);
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      masterTimeline.kill();
    };
  }, []);

  useEffect(() => {
    const section = ourDiffSectionRef.current;
    if (!section) return;

    splitHeadingOurDiff();

    gsap.set(ourDiffSectionheadingRef.current, {
      opacity: 0,
      y: 30,
    });

    gsap.set(ourDiffSectionCardsRef.current, {
      opacity: 0,
    });

    gsap.set(".ourDiff ", {
      filter: "blur(8px)",
      opacity: 0,
    });

    const masterTimeline2 = gsap.timeline();

    ScrollTrigger.create({
      trigger: section,
      start: "top 46%",
      end: "bottom 40%",
      id: "ourDiff ",
      onEnter: () => {
        ourDiffSectionAnimation(masterTimeline2);
        masterTimeline2.restart();
      },
      onEnterBack: () => {
        gsap.to(ourDiffSectionRef.current, {
          opacity: 1,
          duration: 0.5,
        });
      },
      onLeave: () => {
        masterTimeline2.progress(1);
      },
      onLeaveBack: () => {
        masterTimeline2.progress(1);
        gsap.to(ourDiffSectionRef.current, {
          opacity: 0,
          duration: 0.5,
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      masterTimeline2.kill();
    };
  }, []);

  if (loading) {
    return <div className="container mx-auto pt-28 px-6">Loading...</div>;
  }

  return (
    <>
      <section ref={sectionRef} className="container mx-auto pt-28 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="self-center">
            <p
              ref={missiongRef}
              className="text-[18px] text-start text-[#38CFFF] font-[800] mb-2"
            >
              {data.pageTitle}
            </p>
            <h2
              ref={headingRef}
              className="text-3xl text-start md:text-[56px] font-[400] text-[#F4F6F8] leading-tight mb-6 sm:max-w-[85%]"
            >
              {data.pageSubTitle}
            </h2>
            <p
              ref={paragraphRef}
              className="text-[20px] text-start sm:text-[28px] font-semibold text-[#B1BDD2] pb-8"
            >
              {data.pageDescription}
            </p>
          </div>
          <div ref={imageRef}>
            {animationData ? (
              <Lottie animationData={animationData} loop={true} />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-gray-500">Loading animation...</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section ref={ourDiffSectionRef} className="container mx-auto pt-28 px-6">
        <h2
          ref={ourDiffSectionheadingRef}
          className="text-3xl text-center md:text-[56px] font-[400] text-[#F4F6F8] leading-tight mb-6"
        >
          {data.ourDifferenceTitle}
        </h2>
        <div ref={ourDiffSectionCardsRef} className="py-4 sm:py-6 lg:py-8">
          <div className="container mx-auto sm:px-4">
            <div className="about-grid-wrapper">
              {data.ourDifference
                .sort((a, b) => parseInt(a.order) - parseInt(b.order))
                .map((card, index) => (
                  <GradientCard
                    key={index}
                    icon={card.icon.asset.url}
                    className={card.cardBG}
                    forGrid={card.forGrid}
                    degree={card.degree}
                    borderColorRight={card.borderColorRight}
                    borderColorLeft={card.borderColorLeft}
                    x={card.x || "0%"}
                    y={card.y || "0%"}
                    leftColor={card.borderColorLeft}
                  >
                    {card.content}
                  </GradientCard>
                ))}
            </div>
          </div>
        </div>
      </section>

      <FlumeProcess />
      <EngineerLeverage />
      <CTA />
    </>
  );
}
