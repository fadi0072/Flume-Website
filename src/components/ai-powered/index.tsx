/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppContext } from '@/context/AppContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lottie from 'lottie-react';
import React, { useEffect, useRef, useState } from 'react';
import { useWindowSize } from '../animation';

gsap.registerPlugin(ScrollTrigger);

interface IProps {
  section3Ref: React.RefObject<HTMLDivElement | null>;
  setIsSection3Or4InView: any;
  setIsSection5Or6InView: any;
}

const AiPowered: React.FC<IProps> = ({
  section3Ref,
  setIsSection3Or4InView,
  setIsSection5Or6InView,
}) => {
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const descriptionsWrapperRef = useRef<HTMLParagraphElement>(null);
  const imagesRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const aiHeadingRef = useRef<HTMLDivElement>(null);
  const aiSubHeadingRef = useRef<HTMLDivElement>(null);
  const imageWrappersRef = useRef<HTMLDivElement[]>([]);
  const { width: windowWidth, height: windowHeight } = useWindowSize();
  const { mainPageData } = useAppContext();
  const aiPowered: any = mainPageData?.aiPowered[0];
  const [animationDataList, setAnimationDataList] = useState([]);

  const lastActiveIndex = useRef(0);
  const descTimeout = useRef<NodeJS.Timeout | null>(null);

  const addToWrappersRef = (el: HTMLDivElement | null) => {
    if (el && !imageWrappersRef.current.includes(el)) {
      imageWrappersRef.current.push(el);
    }
  };
  useEffect(() => {
    if (aiPowered?.animations?.length) {
      Promise.all(
        aiPowered?.animations.map((anim: any) =>
          fetch(anim.url).then((res) => res.json())
        )
      ).then((allData: any) => setAnimationDataList(allData));
    }
  }, [aiPowered?.animations]);

  const setDefaultAnimation: any = (isHideImages = false) => {
    gsap.killTweensOf([
      aiSubHeadingRef.current,
      descriptionsWrapperRef.current,
      imagesRef.current,
    ]);
    if (isHideImages) {
      gsap.set(aiSubHeadingRef.current, { opacity: 0 });
      gsap.set(descriptionsWrapperRef.current, {
        opacity: 0,
        duration: 0.5,
      });
      gsap.set(imagesRef.current, {
        opacity: 0,
        duration: 0.5,
        zIndex: 10,
      });
    }
  };

  const onUpdateAnimations = (self: any, el: any, originalHeight: any) => {
    const progress = self.progress;
    const newHeight = originalHeight * (1 + 2 * progress);
    el.style.height = `${newHeight}px`;

    let activeIndex = 0;
    if (progress < 0.33) activeIndex = 0;
    else if (progress < 0.66) activeIndex = 1;
    else activeIndex = 2;

    if (lastActiveIndex.current !== activeIndex) {
      if (descTimeout.current) {
        clearTimeout(descTimeout.current);
      }
      imageWrappersRef.current.forEach((wrapper, index) => {
        if (index === activeIndex) {
          gsap.to(wrapper, {
            opacity: 1,
            zIndex: 1,
            scale: 1,
            duration: 1,
          });
        } else {
          gsap.to(wrapper, {
            opacity: 0,
            zIndex: 0,
            scale: 0.98,
            duration: 1,
          });
        }
      });

      descTimeout.current = setTimeout(() => {
        if (descriptionRef.current) {
          gsap.to(descriptionRef.current, {
            opacity: 0,
            y: 20,
            duration: 0.5,
            onComplete: () => {
              if (descriptionRef.current) {
                descriptionRef.current.textContent =
                  aiPowered?.descriptions[activeIndex];
                gsap.to(descriptionRef.current, {
                  y: 0,
                  opacity: 1,
                  duration: 1,
                });
              }
            },
          });
        }
      }, 200);

      lastActiveIndex.current = activeIndex;
    }
  };

  useEffect(() => {
    if (!section3Ref?.current) return;
    const el = section3Ref.current;
    const originalHeight = el.offsetHeight;
    gsap.set(section3Ref.current, {
      opacity: 0,
    });

    setDefaultAnimation(true);
    gsap.set(descriptionRef.current, { opacity: 0, y: 80 });
    gsap.set(imageWrappersRef.current, { opacity: 0, scale: 0.98 });
    gsap.set(aiHeadingRef.current, { opacity: 0 });

    const entranceTL = gsap.timeline({
      defaults: { ease: 'circ.out', duration: 1 },
    });

    if (headingRef.current) {
      const headingChildren = aiHeadingRef.current;
      entranceTL.to(headingChildren, {
        opacity: 1,
        y: 0,
        duration: 1,
      });
    }

    entranceTL.add(() => {
      if (descriptionRef.current) {
        gsap.to(descriptionRef.current, {
          y: 0,
          opacity: 1,
          duration: 1,
        });
      }
      if (imageWrappersRef.current[0]) {
        gsap.to(imageWrappersRef.current[0], {
          opacity: 1,
          scale: 1,
          duration: 1.5,
        });
      }
    }, '-=0.5');

    ScrollTrigger.create({
      trigger: el,
      start: 'top 60%',
      once: true,
      onEnter: () => entranceTL.play(),
      id: 'entrance-animation',
    });

    ScrollTrigger.create({
      trigger: windowWidth <= 768 ? section3Ref.current : el,
      end:
        windowWidth <= 768
          ? `+=${originalHeight * 4}`
          : `+=${originalHeight * 6}`,
      start: 'top 85px',
      pin: windowWidth <= 768,
      onUpdate: (self) => {
        if (windowWidth <= 768) {
          onUpdateAnimations(self, el, originalHeight);
        }
      },
    });

    const trigger = ScrollTrigger.create({
      trigger: windowWidth >= 768 ? el : section3Ref.current,
      start: windowHeight >= 750 ? 'top 30%' : 'top 12%',
      end:
        windowWidth >= 768
          ? `+=${originalHeight * 4.5}`
          : `+=${originalHeight * 6}`,
      pin: windowWidth >= 768,
      scrub: true,
      id: 'aiPower',
      onUpdate: (self) => {
        if (windowWidth >= 768) {
          onUpdateAnimations(self, el, originalHeight);
        }
      },
      onLeave: () => {
        setIsSection3Or4InView(false);
        setIsSection5Or6InView(true);
        el.style.height = '';
        setDefaultAnimation(false);
      },
      onEnterBack: () => {
        setIsSection3Or4InView(true);
        el.style.height = '';
        gsap.to(section3Ref.current, {
          opacity: 1,
          duration: 1,
          scale: 1,
        });
        const timeLine = gsap.timeline();
        animateChars(false);
        timeLine.to(section3Ref.current, {
          opacity: 1,
          duration: 1,
          scale: 1,
        });
        timeLine.to(aiSubHeadingRef.current, {
          opacity: 1,
          duration: 0.5,
          delay: 1,
        });
        timeLine.to(
          descriptionsWrapperRef.current,
          {
            opacity: 1,
            duration: 0.5,
          },
          'joint'
        );

        timeLine.to(
          imagesRef.current,
          {
            opacity: 1,
            duration: 0.5,
          },
          'joint'
        );
      },
      onEnter: () => {
        setIsSection3Or4InView(true);
        splitText();
        const timeLine = gsap.timeline();
        animateChars(true);
        timeLine.to(section3Ref.current, {
          opacity: 1,
          duration: 1,
          scale: 1,
        });
        timeLine.to(aiSubHeadingRef.current, {
          opacity: 1,
          duration: 0.5,
          delay: 1,
        });
        timeLine.to(
          descriptionsWrapperRef.current,
          {
            opacity: 1,
            duration: 0.5,
          },
          'joint'
        );

        timeLine.to(
          imagesRef.current,
          {
            opacity: 1,
            duration: 0.5,
          },
          'joint'
        );
      },
      onLeaveBack: () => {
        setIsSection3Or4InView(false);
        setIsSection5Or6InView(false);

        gsap.to(section3Ref.current, {
          opacity: 0,
          duration: 0.5,
        });
        setDefaultAnimation(true);
      },
    });

    return () => {
      trigger.kill();
      ScrollTrigger.getById('entrance-animation')?.kill();
      entranceTL.kill();
      if (descTimeout.current) {
        clearTimeout(descTimeout.current);
      }
    };
  }, [section3Ref]);

  function splitText() {
    if (!aiHeadingRef.current) return;
    const h = aiHeadingRef.current;
    const words = h.innerText.split(' ');
    let clutter = '';
    words.forEach((word, wIdx) => {
      word.split('').forEach((letter) => {
        clutter += `<span class="aiHeadingRefChar">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += ' ';
      }
    });
    h.innerHTML = clutter;
  }

  function animateChars(isAnimate = false) {
    if (!isAnimate) return;
    return gsap.from('.aiHeadingRefChar', {
      filter: 'blur(8px)',
      opacity: 0,
      duration: 1,
      ease: 'power1.out',
      stagger: {
        each: 0.04,
        from: 'start',
      },
    });
  }

  return (
    <section ref={section3Ref} className=''>
      <div className='container mx-auto px-4 h-full'>
        <div className='grid grid-cols-1 z-10 md:grid-cols-6 items-center h-full'>
          <div className='col-span-3'>
            <div className='flex flex-col justify-between items-center gap-y-10 sm:gap-y-20'>
              <div ref={headingRef} className='w-full z-10 '>
                <h1
                  ref={aiHeadingRef}
                  className='text-[40px] md:text-[46px] lg:text-[56px] font-normal text-[#F4F6F8] mb-3 leading-[45px] md:leading-[50px] lg:leading-[65px]'
                >
                  {aiPowered?.title}
                </h1>

                <div
                  ref={aiSubHeadingRef}
                  className='text-[24px] sm:text-[28px] font-semibold text-[#B1BDD2]'
                  dangerouslySetInnerHTML={{ __html: aiPowered.subtitle }}
                />
              </div>
              <div ref={descriptionsWrapperRef} className='w-full z-10 '>
                <p
                  ref={descriptionRef}
                  className='text-[24px] sm:text-[28px] font-semibold text-white flex mr-auto justify-start md:w-[60%] lg:w-[60%]'
                >
                  {aiPowered?.descriptions[0]}
                </p>
              </div>
            </div>
          </div>
          <div ref={imagesRef} className='col-span-3'>
            <div className='flex justify-end z-10  relative w-full h-[400px] md:h-[500px]'>
              <div
                ref={addToWrappersRef}
                className='ai-image-wrapper z-10  absolute top-[-60px] left-0 w-full h-full flex justify-center items-center opacity-0'
              >
                <Lottie
                  style={{ width: windowWidth >= 768 ? '90%' : '100%' }}
                  // animationData={aiPowered?.animations[0]}
                  animationData={animationDataList[0]}
                  loop={true}
                />
              </div>
              <div
                ref={addToWrappersRef}
                className='ai-image-wrapper z-10  absolute top-[-60px] left-0 w-full h-full flex justify-center items-center opacity-0'
              >
                <Lottie
                  style={{ width: windowWidth >= 768 ? '90%' : '100%' }}
                  animationData={animationDataList[1]}
                  loop={true}
                />
              </div>
              <div
                ref={addToWrappersRef}
                className='ai-image-wrapper z-10  absolute top-[-60px] left-0 w-full h-full flex justify-center items-center opacity-0'
              >
                <Lottie
                  style={{ width: windowWidth >= 768 ? '90%' : '100%' }}
                  animationData={animationDataList[2]}
                  loop={true}
                />
              </div>
            </div>
          </div>
        </div>
        <h1
          className='absolute top-[32%]  sm:top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] select-none break-words whitespace-nowrap z-0 
                    text-[70px] sm:text-[220px]'
          style={{
            background:
              'linear-gradient(0deg, rgba(11, 14, 19, 0.00) 15.83%, #1E2634 134.38%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontFeatureSettings: "'salt' on",
            fontFamily: 'var(--Font-Primary, "Plus Jakarta Sans")',
            fontWeight: '700',
            userSelect: 'none',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            textAlign: 'center',
          }}
        >
          Flume Builds
        </h1>
      </div>
    </section>
  );
};

export default AiPowered;
