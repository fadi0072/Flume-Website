/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useRef, useEffect } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedGradientButton from '../animation/button';
import { useAppContext } from '@/context/AppContext';

gsap.registerPlugin(ScrollTrigger);

interface IProps {
  setIsSection5Or6InView: any;
  setIsSection3Or4InView?: any;
}

const SystemCapablity: React.FC<IProps> = ({
  setIsSection5Or6InView,
  setIsSection3Or4InView,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const subHeadingRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const { mainPageData }: any = useAppContext();
  const systemCapability: any = mainPageData?.systemCapability[0];
  const startingAnimation = (tl: any) => {
    gsap.set([leftColRef.current, rightColRef.current], {
      opacity: 1,
    });

    gsap.set([headingRef.current], {
      opacity: 1,
    });

    tl.to('.headingRefChar', {
      filter: 'blur(0px)',
      opacity: 1,
      duration: 1.2,
      stagger: 0.04,
      ease: 'power1.out',
    });
    tl.to(
      subHeadingRef.current,
      {
        opacity: 1,
        duration: 0.5,
        ease: 'circ.out',
        y: 0,
      },
      '-=1.2'
    );
    tl.to(
      buttonRef.current,
      {
        opacity: 1,
        duration: 0.5,
        ease: 'circ.out',
        y: 0,
      },
      '-=1'
    );

    tl.to(
      paragraphRef.current,
      {
        opacity: 1,
        duration: 0.5,
        ease: 'circ.out',
        y: 0,
      },
      '-=0.8'
    );
  };

  const animationLeave = () => {
    gsap.to([leftColRef.current, rightColRef.current], {
      opacity: 0,
      duration: 1,
    });

    gsap.to([headingRef.current], {
      opacity: 0,
    });
    gsap.to(
      [
        headingRef.current,
        paragraphRef.current,
        subHeadingRef.current,
        buttonRef.current,
      ],
      {
        opacity: 0,
        y: -20,
        duration: 0.5,
      }
    );
    gsap.to([subHeadingRef.current, buttonRef.current], {
      opacity: 0,
      y: 30,
    });
  };
  useEffect(() => {
    animationLeave();
    splitText();

    gsap.set('.headingRefChar', {
      filter: 'blur(8px)',
      opacity: 0,
    });

    const masterTimeline = gsap.timeline();
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 30%',
      end: 'bottom -30%',
      id: 'system',
      pin: true,
      onEnter: () => {
        setIsSection3Or4InView(false);
        startingAnimation(masterTimeline);
        setIsSection5Or6InView(true);
        masterTimeline.progress(0).play();
      },
      onEnterBack: () => {
        masterTimeline.play();
      },
      onLeave: () => {
        masterTimeline.progress(1);
      },
      onLeaveBack: () => {
        masterTimeline.progress(1);
        animationLeave();
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((instance) => instance.kill());
      masterTimeline.kill();
    };
  }, []);

  function splitText() {
    if (!headingRef.current) return;
    const h = headingRef.current;
    const words = h.innerText.split(' ');
    let clutter = '';
    words.forEach((word, wIdx) => {
      word.split('').forEach((letter) => {
        clutter += `<span class="headingRefChar">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += ' ';
      }
    });
    h.innerHTML = clutter;
  }

  return (
    <section ref={sectionRef}>
      <div className='container mx-auto px-4'>
        <div className='grid grid-cols-1 md:grid-cols-6 items-center'>
          <div ref={leftColRef} className='col-span-3'>
            <h1
              ref={headingRef}
              className='text-[32px] sm:text-[56px] font-normal text-[#F4F6F8] sm:leading-[65px]  sm:w-[80%] mr-auto mb-3'
            >
              {systemCapability?.title}
            </h1>
            <p
              ref={paragraphRef}
              className='text-[20px] sm:text-[28px] font-semibold text-[#B1BDD2] sm:w-[70%] mr-auto pb-3'
            >
              {systemCapability?.subtitle}
            </p>
          </div>
          <div className='col-span-1'></div>
          <div ref={rightColRef} className='col-span-2 self-end'>
            <h1
              ref={subHeadingRef}
              className='text-[18px] sm:text-[20px] mb-4 font-[500] text-[#F4F6F8] sm:w-[70%] pb-3 sm:mt-0 mr-auto'
            >
              {systemCapability?.description}
            </h1>
            <div ref={buttonRef} className='flex items-center gap-4'>
              <AnimatedGradientButton
                navigateTo='/contact-us'
                onClick={() => console.log('clicked')}
                borderColor={'#3D8BFF'}
                rippleColor={'#38CFFF'}
                text={systemCapability?.primaryButton?.text}
                icon={<FaArrowRight />}
                className=''
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemCapablity;
