import React, { useEffect, useRef, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { isIOS } from 'react-device-detect';
import gsap from 'gsap';
import Lottie from 'lottie-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContext } from '@/context/AppContext';
import BlurredDiamondBackground from './blured-diamond-background';
import AnimatedGradientButton from '../animation/button';
import { useWindowSize } from '../animation';
import BlurredDiamondBackground2 from './blured-diamond-background2';

gsap.registerPlugin(ScrollTrigger);

const ProcessBuild: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const stepTitleRef = useRef<HTMLHeadingElement>(null);
  const stepDescriptionRef = useRef<HTMLParagraphElement>(null);
  const stepsContainerRef = useRef<HTMLDivElement>(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [animationDataList, setAnimationDataList] = useState<any[]>([]);
  const lastActiveIndex = useRef(0);
  const animationTimeout = useRef<NodeJS.Timeout | null>(null);
  const s1Ref = useRef(null);
  const s2Ref = useRef(null);
  const s3Ref = useRef(null);
  const s4Ref = useRef(null);
  const prevStepRef = useRef(0);
  const charAnimation = useRef<GSAPTween | null>(null);
  const { width: windowWidth, height: windowHeight } = useWindowSize();
  const [blurredDiamondWidth, setBlurredDiamondWidth] = useState(0);

  const [isMounted, setIsMounted] = useState(false);
  const { mainPageData } = useAppContext();

  const processBuildData: any = mainPageData?.processBuild[0];

  useEffect(() => {
    if (processBuildData?.processSteps?.length) {
      const animationUrls = processBuildData.processSteps
        .filter((step: any) => step.animations && step.animations.length > 0)
        .map((step: any) => step.animations[0].url);

      if (animationUrls.length > 0) {
        Promise.all(
          animationUrls.map((url: any) =>
            fetch(url)
              .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch animation');
                return res.json();
              })
              .catch((error) => {
                console.error('Error fetching animation:', error);
                return null;
              })
          )
        ).then((allData) => {
          // Filter out failed requests and set animation data
          const validData = allData.filter((data) => data !== null);
          setAnimationDataList(validData);
        });
      }
    }
  }, [processBuildData.processSteps]);

  useEffect(() => {
    setIsMounted(true);
    return () => {
      setIsMounted(false);
    };
  }, []);

  useEffect(() => {
    setBlurredDiamondWidth(windowWidth);
  }, [windowWidth]);

  function splitText() {
    if (!headingRef.current) return;
    const h = headingRef.current;
    const words = h.innerText.split(' ');
    let clutter = '';
    words.forEach((word, wIdx) => {
      word.split('').forEach((letter) => {
        clutter += `<span class="char2">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += ' ';
      }
    });
    h.innerHTML = clutter;
  }

  function animateChars() {
    gsap.set('.char2', {
      filter: 'blur(8px)',
      opacity: 0,
      y: 0,
    });

    return gsap.to('.char2', {
      filter: 'blur(0px)',
      opacity: 1,
      duration: 0.6,
      ease: 'power1.out',
      stagger: {
        each: 0.04,
        from: 'start',
      },
    });
  }

  useEffect(() => {
    if (!isMounted) return;
    splitText();
    const tl = gsap.timeline();
    tl.clear();

    const direction =
      currentStep > prevStepRef.current ? 'forward' : 'backward';
    prevStepRef.current = currentStep;

    tl.to(
      s1Ref.current,
      {
        opacity: 1,
        duration: 0.3,
      },
      0
    );

    if (direction === 'forward') {
      if (currentStep >= 1) {
        gsap.to(s2Ref.current, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'circ.out',
        });
      }
      if (currentStep >= 2) {
        gsap.to(s3Ref.current, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'circ.out',
        });
      }
      if (currentStep >= 3) {
        gsap.to(s4Ref.current, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'circ.out',
        });
      }
    } else {
      if (currentStep <= 2) {
        gsap.to(s4Ref.current, {
          opacity: 0,
          y: -100,
          duration: 0.5,
          ease: 'circ.in',
        });
      }
      if (currentStep <= 1) {
        gsap.to(s3Ref.current, {
          opacity: 0,
          y: -100,
          duration: 0.5,
          ease: 'circ.in',
        });
      }
      if (currentStep <= 0) {
        gsap.to(s2Ref.current, {
          opacity: 0,
          y: -100,
          duration: 0.5,
          ease: 'circ.in',
        });
      }
    }

    return () => {
      tl.kill();
    };
  }, [currentStep, isMounted]);

  const startAnimation = () => {
    gsap.to(sectionRef.current, {
      opacity: 1,
      duration: 2,
    });
    gsap.to(headingRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: 'circ.out',
    });
    const tl = gsap.timeline();
    tl.add(animateChars());

    tl.to(
      paragraphRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'circ.out',
        delay: 0.4,
      },
      '-=0.6'
    );

    tl.to(
      buttonRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'circ.out',
      },
      'join'
    );

    tl.to(
      stepsContainerRef.current,
      {
        opacity: 1,
        duration: 0.6,
        delay: 0.2,
        ease: 'circ.out',
      },
      'join'
    );
  };

  const resetAnimation = () => {
    gsap.to(sectionRef.current, {
      opacity: 0,
      duration: 2,
    });
    gsap.killTweensOf([
      headingRef.current,
      paragraphRef.current,
      buttonRef.current,
      stepTitleRef.current,
      stepDescriptionRef.current,
      s4Ref.current,
      s3Ref.current,
      s2Ref.current,
      s1Ref.current,
    ]);

    gsap.to([headingRef.current, paragraphRef.current, buttonRef.current], {
      opacity: 0,
      duration: 0.3,
    });
    gsap.to(stepsContainerRef.current, {
      opacity: 0,
      ease: 'circ.out',
    });
  };

  useEffect(() => {
    if (!isMounted) return;
    if (!sectionRef.current || !stepsContainerRef.current) return;
    const el = sectionRef.current;
    const originalHeight = el.offsetHeight;

    const stepsContainer = stepsContainerRef.current;

    gsap.set(
      [
        headingRef.current,
        paragraphRef.current,
        buttonRef.current,
        stepTitleRef.current,
        stepDescriptionRef.current,
      ],
      {
        opacity: 0,
        y: 20,
      }
    );
    gsap.set(sectionRef.current, {
      opacity: 0,
    });

    gsap.to([stepTitleRef.current, stepDescriptionRef.current], {
      opacity: 1,
      y: 0,
      duration: 0.5,
    });

    const stepsHeight = stepsContainer.offsetHeight;
    const viewportHeight = window.innerHeight;
    const additionalScroll = stepsHeight - viewportHeight + 50;

    ScrollTrigger.create({
      trigger: el,
      start:
        windowHeight >= 750
          ? 'top top'
          : windowWidth < 500
            ? 'top -5%'
            : 'top -36%',
      end: `+=${originalHeight * 3}`,
      pin: true,
      id: 'mainPin',
      onUpdate: (self) => {
        const progress = self.progress;
        const newHeight = originalHeight * (1 + 2 * progress);
        el.style.height = `${newHeight}px`;

        const direction = self.direction;
        let activeIndex = 0;
        if (progress < 0.33) activeIndex = 0;
        else if (progress < 0.66) activeIndex = 1;
        else if (progress < 0.99) activeIndex = 2;
        else activeIndex = 3;

        if (lastActiveIndex.current !== activeIndex) {
          if (animationTimeout.current) {
            clearTimeout(animationTimeout.current);
          }

          animationTimeout.current = setTimeout(() => {
            setCurrentStep(activeIndex);

            if (stepTitleRef.current) {
              gsap.set(stepTitleRef.current, {
                opacity: 0,
                y: direction === 1 ? 20 : -20,
                duration: 0,
              });

              gsap.fromTo(
                stepTitleRef.current,
                {
                  y: direction === 1 ? -20 : 20,
                  opacity: 0,
                },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  ease: 'power2.out',
                }
              );
            }

            if (stepDescriptionRef.current) {
              gsap.set(stepDescriptionRef.current, {
                opacity: 0,
                y: direction === 1 ? 20 : -20,
                duration: 0,
              });

              gsap.fromTo(
                stepDescriptionRef.current,
                {
                  y: direction === 1 ? -20 : 20,
                  opacity: 0,
                },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  ease: 'power2.out',
                }
              );
            }
          }, 200);

          lastActiveIndex.current = activeIndex;
        }
      },
    });

    const stepTrigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: windowWidth >= 768 ? 'top 60%' : 'top 60%',
      end: 'bottom bottom',
      scrub: 0.5,
      id: 'steps',

      onLeaveBack: () => {
        resetAnimation();
      },

      onEnter: () => {
        startAnimation();
      },
    });

    return () => {
      stepTrigger.kill();
      ScrollTrigger.getById('mainPin')?.kill();
      if (animationTimeout.current) {
        clearTimeout(animationTimeout.current);
      }
      if (charAnimation.current) {
        charAnimation.current.kill();
      }
    };
  }, [isMounted, windowWidth, windowHeight]);

  return (
    <section ref={sectionRef} className='w-full z-150 pt-20'>
      <div ref={containerRef} className='container mx-auto px-4'>
        <h1
          ref={headingRef}
          className='text-center text-[#F4F6F8] text-3xl sm:text-[56px] font-normal pb-2'
        >
          {processBuildData?.title}
        </h1>

        <p
          ref={paragraphRef}
          className='text-[#B1BDD2] sm:max-w-3/4 mx-auto text-center text-[20px] sm:text-[28px] font-semibold'
        >
          {processBuildData.subtitle}
        </p>

        {/* Static CTA button */}
        <div
          ref={buttonRef}
          className='flex justify-center mt-5 sm:mt-10 w-full sm:w-auto'
        >
          <AnimatedGradientButton
            navigateTo={processBuildData.primaryButton.link}
            text={processBuildData.primaryButton.text}
            onClick={() => console.log('clicked')}
            borderColor={'#3D8BFF'}
            rippleColor={'#38CFFF'}
            icon={<FaArrowRight />}
          />
        </div>

        {/* Dynamic step content */}
        <div
          ref={stepsContainerRef}
          className='flex opacity-0 flex-col justify-center mt-10 relative'
        >
          <h3
            ref={stepTitleRef}
            className='text-center text-[#F4F6F8] text-3xl font-bold pb-3'
          >
            {processBuildData.processSteps[currentStep]?.title || ''}
          </h3>
          <p
            ref={stepDescriptionRef}
            className='text-[#F4F6F8] max-w-3/4 mx-auto text-center text-xl font-medium'
          >
            {processBuildData.processSteps[currentStep]?.description || ''}
          </p>

          <div className='relative h-[550px]'>
            <div className='absolute top-0 left-0 w-full h-full flex justify-center items-center'>
              <div className='relative'>
                {/* Step 4 Animation */}
                <div
                  ref={s4Ref}
                  className='absolute sm:w-[350px] w-[300px] -top-[60px] z-30 opacity-0'
                >
                  {animationDataList[3] ? (
                    <Lottie animationData={animationDataList[3]} loop={true} />
                  ) : (
                    <div className='w-full h-full bg-gray-800 rounded-lg flex items-center justify-center'>
                      <span className='text-white'>Step 4 Animation</span>
                    </div>
                  )}
                </div>

                {/* Step 3 Animation */}
                <div
                  ref={s3Ref}
                  className='absolute sm:w-[350px] w-[300px] -top-[70px] z-20 opacity-0'
                >
                  {animationDataList[2] ? (
                    <Lottie animationData={animationDataList[2]} loop={true} />
                  ) : (
                    <div className='w-full h-full bg-gray-800 rounded-lg flex items-center justify-center'>
                      <span className='text-white'>Step 3 Animation</span>
                    </div>
                  )}
                </div>

                {/* Step 2 Animation (Diamond Background) */}
                <div
                  ref={s2Ref}
                  className='absolute sm:w-[350px] w-[300px] top-[22] sm:top-[42px] z-10 opacity-0'
                >
                  {isIOS ? (
                    <BlurredDiamondBackground2
                      width={blurredDiamondWidth >= 640 ? 350 : 300}
                    />
                  ) : (
                    <BlurredDiamondBackground
                      width={blurredDiamondWidth >= 640 ? 350 : 300}
                    />
                  )}
                </div>

                {/* Step 1 Animation */}
                <div ref={s1Ref} className='opacity sm:w-[350px] w-[300px]'>
                  {animationDataList[0] ? (
                    <Lottie animationData={animationDataList[0]} loop={true} />
                  ) : (
                    <div className='w-full h-full bg-gray-800 rounded-lg flex items-center justify-center'>
                      <span className='text-white'>Step 1 Animation</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessBuild;
