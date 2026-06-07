import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContext } from '@/context/AppContext';

gsap.registerPlugin(ScrollTrigger);

const LetsBuild: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const { mainPageData } = useAppContext();

  // Get letsBuild data from Sanity with fallbacks
  const letsBuildData: any = mainPageData?.letsBuild?.[0] || {
    _id: 'default-id',
    _type: 'letsBuild',
    title: "Let's Build the Backbone of Your Business",
    subtitle: "You can't scale on broken systems",
    order: 1,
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
    const words = h.innerText.split(' ');
    let clutter = '';
    words.forEach((word, wIdx) => {
      word.split('').forEach((letter) => {
        clutter += `<span class="letsBuild">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += ' ';
      }
    });
    h.innerHTML = clutter;
  }

  const startAnimation = (tl: any) => {
    tl.to('.letsBuild', {
      filter: 'blur(0px)',
      opacity: 1,
      duration: 1.2,
      stagger: 0.04,
      ease: 'power1.out',
    })
      .to(
        headingRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'circ.out',
        },
        '<'
      )
      .to(
        paragraphRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'circ.out',
          delay: 0.3,
        },
        '-=1.5'
      );
  };

  useEffect(() => {
    if (!isMounted) return;
    const section = sectionRef.current;
    if (!section) return;
    splitText();

    gsap.set([headingRef.current, paragraphRef.current], {
      opacity: 0,
      y: 30,
    });

    gsap.set('.letsBuild', {
      filter: 'blur(8px)',
      opacity: 0,
    });

    const masterTimeline = gsap.timeline();

    ScrollTrigger.create({
      trigger: section,
      start: 'top 38%',
      end: 'bottom 20%',
      id: 'letsBuild',
      pin: true,
      onEnter: () => {
        startAnimation(masterTimeline);
        masterTimeline.restart();
      },
      onEnterBack: () => {
        masterTimeline.play();
      },
      onLeave: () => {
        masterTimeline.progress(1);
      },
      onLeaveBack: () => {
        masterTimeline.progress(1);
        gsap.to([headingRef.current, paragraphRef.current], {
          opacity: 0,
          y: 30,
          duration: 0.5,
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      masterTimeline.kill();
    };
  }, [isMounted]);

  return (
    <div ref={sectionRef} className='w-full z-150'>
      <div className={`py-10 mx-auto`}>
        <div className='text-center max-w-[1100px] mx-auto'>
          <h2
            ref={headingRef}
            className='text-[#F4F6F8] sm:font-[600] leading-[48px] md:leading-26 text-[40px] md:text-[86px] mb-3 md:mb-0'
          >
            {letsBuildData.title}
          </h2>
          <p
            ref={paragraphRef}
            className='text-[20px] sm:text-[28px] text-[#B1BDD2] font-normal  mb-0'
          >
            {letsBuildData.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LetsBuild;
