/* eslint-disable @typescript-eslint/no-explicit-any */
import { urlFor } from '@/sanity/client';
import { CardProps } from '@/utils/interfaces/card';
import Lottie from 'lottie-react';
import React, { useEffect, useRef, useState } from 'react';
import { useWindowSize } from '../animation';
import './style.css';

const Card: React.FC<CardProps> = ({ index, totalCards, isLast, feature }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { width: windowWidth, height: innerHeightOfScreen } = useWindowSize();
  const cardInnerRef = useRef<HTMLDivElement>(null);
  const [lottieData, setLottieData] = useState<any>(null);

  // Fetch Lottie JSON when feature changes

  useEffect(() => {
    if (feature?.lottieAnimation?.asset?.url) {
      fetch(feature.lottieAnimation.asset.url)
        .then((res) => res.json())
        .then((data) => setLottieData(data))
        .catch((err) => console.error('Failed to load Lottie JSON:', err));
    }
  }, [feature]);

  useEffect(() => {
    if (isLast || !cardRef.current || !cardInnerRef.current) return;

    const nextCard = cardRef.current.nextElementSibling as HTMLElement;
    if (!nextCard) return;

    const toScale = 1 - (totalCards - 1 - index) * 0.05;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const percentageY = entry.intersectionRatio;
        const scale = valueAtPercentage(1, toScale, percentageY);
        const brightness = valueAtPercentage(1, 0.9, percentageY);

        if (cardInnerRef.current) {
          cardInnerRef.current.style.transform = `scale(${scale})`;
          cardInnerRef.current.style.filter = `brightness(${brightness})`;
        }
      },
      {
        threshold: Array.from({ length: 100 }, (_, i) => i * 0.01),
        rootMargin: `${window.innerHeight - cardRef.current.clientHeight}px 0px 0px 0px`,
      }
    );

    observer.observe(nextCard);
    return () => observer.disconnect();
  }, [index, isLast, totalCards]);

  const valueAtPercentage = (from: number, to: number, percentage: number) => {
    return from + (to - from) * percentage;
  };

  return (
    <div
      ref={cardRef}
      className='card'
      style={{
        paddingTop: `${20 + index * 20}px`,
        width: '100%',
      }}
    >
      <div
        ref={cardInnerRef}
        className='card__inner'
        style={{
          transform: 'scale(1)',
          filter: 'brightness(1)',
          transition: 'transform 0.3s ease, filter 0.3s ease',
        }}
      >
        <div className='w-full flex justify-center'>
          <div
            key={feature.id}
            className='grid w-full grid-cols-1 md:grid-cols-2 bg-[radial-gradient(110.82%_77.49%_at_56.13%_-9.28%,#1E2634_0%,#0B0E13_100%)] relative items-center text-white py-10  mx-auto rounded-[24px] px-4 mb-6 cusome-card'
          >
            <div className='col-span-1'>
              <div
                className={`h-[200px] ${innerHeightOfScreen <= 750 ? 'sm:h-[300px]' : 'sm:h-[450px]'}  mb-8 sm:mb-0 flex item-center justify-center`}
              >
                <Lottie
                  style={{
                    width: windowWidth >= 768 ? '85%' : '100%',
                    margin: '0 auto',
                  }}
                  animationData={lottieData}
                  loop={true}
                />
              </div>
            </div>
            <div className='col-span-1'>
              <div
                className={`flex flex-row sm:flex-col items-center sm:items-start`}
              >
                {feature?.icon && (
                  <img
                    src={urlFor(feature?.icon)?.url()}
                    alt={`Feature ${feature.id} icon`}
                    className={`w-[60px] h-[60px] sm:w-[100px] sm:h-[100px] mr-4`}
                  />
                )}
                <h2 className='text-[#F4F6F8] text-[26px] sm:text-[32px] font-bold my-4 tracking-[0.5px]'>
                  {feature.title}
                </h2>
              </div>
              <p className='text-[20px] font-[500] text-[#F4F6F8] sm:w-[70%] mr-auto'>
                {feature.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Card;
