/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Card from './index';
import './style.css';
import { CardsContainerProps } from '@/utils/interfaces/card';

const CardsContainer: React.FC<CardsContainerProps> = ({
  cards,
  setIsSection5Or6InView,
  setIsSection7OrFinalInView,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSectionStart, setIsSectionStart] = useState(false);
  const maxMoveDistance = 8;

  useEffect(() => {
    if (containerRef.current && cards.length > 0) {
      const firstCard = containerRef.current.querySelector(
        '.card'
      ) as HTMLElement;
      if (firstCard) {
        containerRef.current.style.setProperty(
          '--cards-count',
          cards.length.toString()
        );
        containerRef.current.style.setProperty(
          '--card-height',
          `${firstCard.clientHeight}px`
        );
      }
    }
  }, [cards]);

  useEffect(() => {
    const containerEl = containerRef.current;
    if (!containerEl) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerEl.getBoundingClientRect();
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
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(containerEl, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: 'power2.out',
      });
    };

    containerEl.addEventListener('mousemove', handleMouseMove);
    containerEl.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      containerEl.removeEventListener('mousemove', handleMouseMove);
      containerEl.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const containerEl = containerRef.current;
    if (!containerEl) return;
    let prevPosition = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const currentPosition = entry.boundingClientRect.top;
          const isScrollingUp = currentPosition < prevPosition;
          const isConsideredInView = entry.intersectionRatio > 0.1;
          prevPosition = currentPosition;
          setIsSectionStart(isConsideredInView);
          if (isConsideredInView && setIsSection7OrFinalInView) {
            setIsSection7OrFinalInView(false);
            setIsSection5Or6InView(true);
          }
          if (
            !isConsideredInView &&
            setIsSection7OrFinalInView &&
            isSectionStart &&
            isScrollingUp
          ) {
            setIsSection7OrFinalInView(true);
            setIsSection5Or6InView(false);
          }
        });
      },
      {
        threshold: [0, 0.1, 0.9],
        rootMargin: '-50px 0px',
      }
    );

    observer.observe(containerEl);
    return () => {
      observer.unobserve(containerEl);
    };
  }, [setIsSection5Or6InView, setIsSection7OrFinalInView, isSectionStart]);
  return (
    <div
      className='cards'
      ref={containerRef}
      style={{
        willChange: 'transform',
        position: 'relative',
      }}
    >
      {cards.map((card: any, index: number) => (
        <Card
          key={index}
          index={index}
          totalCards={cards.length}
          isLast={index === cards.length - 1}
          feature={card}
        />
      ))}
    </div>
  );
};

export default CardsContainer;
