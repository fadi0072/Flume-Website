/* eslint-disable @typescript-eslint/no-explicit-any */
import { FaArrowRight } from 'react-icons/fa';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRouter } from 'next/navigation';
import AnimatedGradientButton from '../animation/button';
import { useAppContext } from '@/context/AppContext';

gsap.registerPlugin(ScrollTrigger);

interface IProps {
  headingRef: any;
  section1Ref: any;
  heroSection: any;
  heroP1: any;
  heroP2: any;
  heroButtons: any;
}

const HeroBanner: React.FC<IProps> = ({
  headingRef,
  section1Ref,
  heroSection,
  heroP1,
  heroP2,
  heroButtons,
}) => {
  const heroSectionWrapper = useRef<HTMLDivElement>(null);
  const { mainPageData } = useAppContext();
  const heroBanner: any = mainPageData?.heroBanner;
  function splitText() {
    if (!heroSection.current) return;
    const h = heroSection.current;
    const words = h.innerText.split(' ');
    let clutter = '';
    words.forEach((word: any, wIdx: any) => {
      word.split('').forEach((letter: any) => {
        clutter += `<span class="heroChar2">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += ' ';
      }
    });
    h.innerHTML = clutter;
  }
  function splitSecondText() {
    if (!heroP1.current) return;
    const h = heroP1.current;
    const words = h.innerText.split(' ');
    let clutter = '';
    words.forEach((word: any, wIdx: any) => {
      word.split('').forEach((letter: any) => {
        clutter += `<span class="heroChar3">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += ' ';
      }
    });
    h.innerHTML = clutter;
  }
  const router = useRouter();
  useEffect(() => {
    const section = heroSection.current;
    if (!section) return;
    splitText();
    splitSecondText();
    gsap.set('.heroChar2, .heroChar3', {
      filter: 'blur(8px)',
      opacity: 0,
    });

    gsap.set(
      [
        heroSection.current,
        heroP1.current,
        heroP2.current,
        heroButtons.current,
      ],
      {
        opacity: 0,
      }
    );

    const charAnimationTL = gsap.timeline({ paused: true });
    const contentFadeTL = gsap.timeline({ paused: true });

    charAnimationTL
      .to('.heroChar2', {
        filter: 'blur(0px)',
        opacity: 1,
        duration: 1.2,
        stagger: 0.04,
        ease: 'power1.out',
      })
      .to(
        '.heroChar3',
        {
          filter: 'blur(0px)',
          opacity: 1,
          duration: 0.3,
          stagger: 0.01,
          ease: 'power1.out',
        },
        '-=0.8'
      );

    contentFadeTL
      .to([heroSection.current, heroP1.current], {
        opacity: 1,
        duration: 0.5,
      })
      .to(
        [heroP2.current, heroButtons.current],
        {
          opacity: 1,
          duration: 0.5,
        },
        '+=1.5'
      );

    ScrollTrigger.create({
      trigger: heroSectionWrapper.current,
      start: 'top top',
      end: 'bottom top',
      id: 'sectionhero',
      pin: true,
      onEnter: () => {
        charAnimationTL.progress(0).play();
        contentFadeTL.progress(0).play();
      },
      onLeave: () => {
        charAnimationTL.progress(1);
        contentFadeTL.progress(1);
      },
      onEnterBack: () => {
        charAnimationTL.play();
        contentFadeTL.play();
      },
      onLeaveBack: () => {
        gsap.to(
          [
            heroSection.current,
            heroP1.current,
            heroP2.current,
            heroButtons.current,
          ],
          {
            opacity: 0,
            duration: 0.5,
          }
        );
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      charAnimationTL.kill();
      contentFadeTL.kill();
    };
  }, []);

  return (
    <div>
      <section
        ref={section1Ref}
        className='min-h-[50vh] flex items-end justify-center z-10'
      >
        <div className='text-center text-white max-w-4xl mx-auto px-4'>
          <h2
            ref={headingRef}
            className='text-4xl sm:text-[56px] max-w-4xl font-normal mb-6'
          >
            {mainPageData?.pageTitle}
          </h2>
        </div>
      </section>
      <section
        ref={heroSectionWrapper}
        className='min-h-screen z-20 flex flex-col justify-center items-center  text-center text-white'
      >
        <div className='container mx-auto px-4 text-center'>
          <h1
            ref={heroSection}
            className='text-[40px] sm:max-w-3xl mx-auto leading-[48px] md:text-[64px] md:leading-[72px] lg:text-[86px] lg:leading-[103px] font-semibold'
          >
            {heroBanner[0]?.title}
          </h1>
          <p
            ref={heroP1}
            className='text-[#F4F6F8] text-[18px] md:text-[22px] lg:text-[28px] mt-4 mb-8 font-semibold lg:w-[80%] mx-auto'
          >
            {heroBanner[0]?.subtitle}
          </p>

          <h6
            ref={heroP2}
            className='text-[#B1BDD2] text-[16px] md:text-[18px] lg:text-[20px] font-medium'
          >
            {heroBanner[0]?.description}
          </h6>

          <div
            ref={heroButtons}
            className='btn-wrapper mt-7 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5'
          >
            <AnimatedGradientButton
              navigateTo='/contact-us'
              text={heroBanner[0]?.primaryButton?.text}
              onClick={() => console.log('clicked')}
              icon={<FaArrowRight />}
              className='py-3! px-4!  sm:py-4! sm:px-5! '
              borderColor={'#3D8BFF'}
              rippleColor={'#38CFFF'}
            />
            <button
              onClick={() => router.push('/solutions')}
              className='text-white  py-3! px-4!  w-full  sm:w-auto sm:py-[18px]! sm:px-5!  hover:bg-[#1E2634]! transition-colors duration-300 rounded-[30px] text-lg  flex justify-center gap-[16px] items-center cursor-pointer font-bold'
            >
              {heroBanner[0]?.secondaryButton?.text} <FaArrowRight />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroBanner;
