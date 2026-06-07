'use client';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AiPowered from '@/components/ai-powered';
import CTA from '@/components/cta';
import FeaturesCards from '@/components/features-cards';
import WebFooter from '@/components/footer';
import WebHeader from '@/components/header';
import HeroBanner from '@/components/hero';
import LetsBuild from '@/components/lets-build';
import ProcessBuild from '@/components/process-build';
import SystemCapablity from '@/components/system-capablity';
import WhatWeBuild from '@/components/what-we-build';
import FlumeFunnel from '../animation';
import { useLenisScroll } from '@/utils/hooks/useLenisScroll';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MainPage = () => {
  useLenisScroll();
  const section3Ref = React.useRef<HTMLDivElement>(null);
  const section4Ref = React.useRef<HTMLDivElement>(null);
  const [isSection3Or4InView, setIsSection3Or4InView] = useState(false);
  const [isSection5Or6InView, setIsSection5Or6InView] = useState(false);
  const section5Ref = React.useRef<HTMLDivElement>(null);
  const [isSection7OrFinalInView, setIsSection7OrFinalInView] = useState(false);
  const section1Ref = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const heroSection = useRef(null);
  const heroP1 = useRef(null);
  const heroP2 = useRef(null);
  const heroButtons = useRef(null);

  function splitText() {
    if (!heading.current) return;
    const h = heading.current;
    const words = h.innerText.split(' ');
    let clutter = '';
    words.forEach((word, wIdx) => {
      word.split('').forEach((letter) => {
        clutter += `<span class="headingChar">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += ' ';
      }
    });
    h.innerHTML = clutter;
  }

  useGSAP(() => {
    gsap.set(
      [
        heroSection.current,
        heroP1.current,
        heroP2.current,
        heroButtons.current,
        section1Ref.current,
      ],
      { opacity: 0 }
    );
  });

  useEffect(() => {
    const section = heading.current;
    if (!section) return;
    splitText();
    gsap.set('.headingChar', {
      filter: 'blur(8px)',
      opacity: 0,
    });

    const headingAnimationTL = gsap.timeline({
      paused: true,
    });

    headingAnimationTL.to('.headingChar', {
      filter: 'blur(0px)',
      opacity: 1,
      duration: 1,
      stagger: 0.04,
      ease: 'power1.out',
    });

    const st = ScrollTrigger.create({
      trigger: heading.current,
      start: 'top 40%',
      end: 'bottom 20%',
      onUpdate: (self) => {
        const progress = self.progress;

        if (progress > 0.7) {
          if (gsap.getProperty(section1Ref.current, 'opacity') !== 0) {
            gsap.to(section1Ref.current, {
              opacity: 0,
              duration: 0.2,
            });
          }
        } else {
          if (gsap.getProperty(section1Ref.current, 'opacity') !== 1) {
            gsap.to(section1Ref.current, {
              opacity: 1,
              duration: 0.2,
            });
          }
        }
      },
      onEnter: () => {
        headingAnimationTL.play();
      },
      onEnterBack: () => {
        headingAnimationTL.restart();
      },
      onLeave: () => {
        headingAnimationTL.progress(1);
      },
      onLeaveBack: () => {
        headingAnimationTL.restart();
      },
    });

    setTimeout(() => {
      headingAnimationTL.play();
    }, 10);

    // Cleanup
    return () => {
      st.kill();
      headingAnimationTL.kill();
    };
  }, []);

  return (
    <div className='relative' id='mainWrapper'>
      <FlumeFunnel
        isSection3Or4InView={isSection3Or4InView}
        isSection5Or6InView={isSection5Or6InView}
        isIsometricFloorInView={isSection7OrFinalInView}
      />
      <WebHeader />
      <div className='relative z-20'>
        {/* Section 1 */}

        <HeroBanner
          section1Ref={section1Ref}
          headingRef={heading}
          heroSection={heroSection}
          heroP1={heroP1}
          heroP2={heroP2}
          heroButtons={heroButtons}
        />
        <AiPowered
          section3Ref={section3Ref}
          setIsSection3Or4InView={setIsSection3Or4InView}
          setIsSection5Or6InView={setIsSection5Or6InView}
        />
        <div ref={section4Ref}>
          <SystemCapablity
            setIsSection5Or6InView={setIsSection5Or6InView}
            setIsSection3Or4InView={setIsSection3Or4InView}
          />
          <FeaturesCards
            setIsSection5Or6InView={setIsSection5Or6InView}
            setIsSection7OrFinalInView={setIsSection7OrFinalInView}
          />
        </div>
        <div ref={section5Ref}>
          <ProcessBuild />
        </div>
        <WhatWeBuild setIsSection7OrFinalInView={setIsSection7OrFinalInView} />
        <LetsBuild />
        <CTA />
        <WebFooter />
      </div>
    </div>
  );
};

export default MainPage;
