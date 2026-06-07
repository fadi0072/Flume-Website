import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuresData } from "@/utils/constant";
import { useWindowSize } from ".";
import Lottie from "lottie-react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);
interface IProps {
  setIsSection5Or6InView?: any;
  setIsSection7OrFinalInView?: any;
}
const CardAnimation: React.FC<IProps> = ({ setIsSection5Or6InView, setIsSection7OrFinalInView }) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const extraTriggerRef = useRef<HTMLDivElement>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const cardWrappersRef = useRef<(HTMLDivElement | null)[]>([]);
  const { width: windowWidth, height:innerHeightOfScreen } = useWindowSize();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => {
      setIsMounted(false);
    };
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const cardWrappers = cardWrappersRef.current.filter(
      Boolean
    ) as HTMLDivElement[];

    if (cardWrappers.length === 0) return;

    const scaleMax = gsap.utils.mapRange(1, cardWrappers.length - 1, 0.95, 1);

    const blockHeight = 800;
    const time = 4;

    // Set initial styles
    gsap.set(cardWrappers, {
      y: (index) => 20 * index,
      transformOrigin: "center top",
      opacity: 0,
    });


    const maxMoveDistance = 8;
    let containerEl: HTMLDivElement | null = null;
    if (extraTriggerRef.current) {
      containerEl = extraTriggerRef.current;
    }
    const parentEl = containerEl?.parentElement;

    const handleMouseMove = (e: MouseEvent) => {
      if (!parentEl || !containerEl) return;
      const rect = parentEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const deltaX = x - centerX;
      const deltaY = y - centerY;

      const moveX = (deltaX / centerX) * maxMoveDistance;
      const moveY = (deltaY / centerY) * maxMoveDistance;

      gsap.to(containerEl, {
        x: moveX,
        y: moveY,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      if (!containerEl) return;
      gsap.to(containerEl, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    if (parentEl) {
      parentEl.addEventListener("mousemove", handleMouseMove);
      parentEl.addEventListener("mouseleave", handleMouseLeave);
    }
  
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top 105%",
        end: `${blockHeight * 5} top`,
        scrub: true,
        id: "cards",
      },
    });

    tl.from(cardContainerRef.current, {
      y: () => blockHeight / 2,
      duration: 1,
    });

    tl.to(cardWrappers, {
      yPercent: (i) => (i === 0 ? -106 : -106 * (i + 1)), 
      duration: time / 2,
      stagger: time,
      opacity: 1,
    });

    tl.to(
      cardWrappers.filter((_, i) => i !== cardWrappers.length - 1),
      {
        rotationX: -20,
        scale: (index) => scaleMax(index),
        stagger: { each: time },
      },
      "<"
    );

    ScrollTrigger.refresh();
    const end = tl.scrollTrigger?.end;

    ScrollTrigger.create({
      trigger: extraTriggerRef.current,
      start: windowWidth>= 768 ? innerHeightOfScreen>750 ? "top 82%" : "top 80%" : "top 90%",
      end: (el) => {
        return end ?? 'bottom+=100';
      },
      pin: true,
      id: 'triger2',
      onLeave: () => {
        setIsSection5Or6InView(false)
        setIsSection7OrFinalInView(true)
      },
      onEnterBack: () => {
        setIsSection5Or6InView(true)
        setIsSection7OrFinalInView(false)
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      tl.kill();
      if (parentEl) {
        parentEl.removeEventListener("mousemove", handleMouseMove);
        parentEl.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [isMounted]);

  const getHeightClass = React.useCallback(() => {
    if(innerHeightOfScreen<750){
      return 300;
    }else{
      return ''
    }
  }, [innerHeightOfScreen, isMounted]);

  return (
    <div className="w-full flex justify-center">
      <div className={` w-fit `}>
        <div className={''} ref={triggerRef}>
          <div className={'h-[350px]'} ref={extraTriggerRef}>
            <div className={windowWidth>= 768 ? `h-[550px]` :`h-[450px] `} ref={cardContainerRef}>
              {featuresData.map((feature, index) => (
                <div
                  key={feature.id}
                  ref={(el) => {
                    cardWrappersRef.current[index] = el;
                  }}
                  className="grid grid-cols-1 md:grid-cols-2 bg-[radial-gradient(110.82%_77.49%_at_56.13%_-9.28%,#1E2634_0%,#0B0E13_100%)] relative items-center text-white py-10  mx-auto rounded-[24px] px-4 mb-6 border border-t-[#1E2634] border-r-[#59729b] border-b-[#59729B] border-l-[#1E2634]">
                  <div className="col-span-1">
                    <div style={{height:isMounted ? getHeightClass() : 200}} className="h-[200px]  sm:h-[450px] mb-8 sm:mb-0 flex item-center justify-center">
                      <Lottie style={{ width:  windowWidth>= 768 ? '85%' :'100%', margin: '0 auto' }} animationData={feature.lottie} loop={true} />
                    </div>
                  </div>
                  <div className="col-span-1">
                    <div className={`flex flex-row sm:flex-col items-center  sm:items-start`}>
                    <img src={feature.icon} alt={`Feature ${feature.id} icon`}  className={`w-[60px] h-[60px]  sm:w-[100px] sm:h-[100px] mr-4`} />
                    <h2 className="text-[#F4F6F8] text-[26px] sm:text-[32px] font-bold my-4 tracking-[0.5px]" >
                     {feature.title}
                    </h2>
                    </div>
                    <p className="text-[20px] font-[500] text-[#F4F6F8] sm:w-[70%] mr-auto">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardAnimation;
