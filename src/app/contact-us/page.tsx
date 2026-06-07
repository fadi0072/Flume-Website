"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactFormFields from "@/components/forms/ContactFormFields";
import CTA from "@/components/cta";
import { useAppContext } from "@/context/AppContext";
gsap.registerPlugin(ScrollTrigger);

export default function ContactForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const contactUsRef = useRef<HTMLParagraphElement>(null);
  const sectionCardRef = useRef<HTMLDivElement>(null);
  const bookDemoRef = useRef<HTMLDivElement>(null);

  const { contactUsData, loading } = useAppContext();

  // Fallback data
  const fallbackData = {
    pageTitle: "Contact Us",
    pageSubTitle: "Talk to an Engineer— Not a Sales Rep",
    pageDescription:
      "Tell us what system is slowing you down. We'll map the fix and give you a clear build plan—no fluff, no obligation.",
    emailText: "You can also email us at",
    email: "projects@flumetech.io",
    bookingButton: {
      text: "Book a demo",
      link: "#",
    },
    submitButton: {
      text: "Submit",
      link: "#",
    },
    submitDescription:
      "We reply within one business day. Your data stays private—no spam, ever.",
  };

  // Use Sanity data or fallback
  const data = contactUsData || fallbackData;

  function splitText() {
    if (!headingRef.current) return;
    const h = headingRef.current;
    const words = h.innerText.split(" ");
    let clutter = "";
    words.forEach((word, wIdx) => {
      word.split("").forEach((letter) => {
        clutter += `<span class="salesRep">${letter}</span>`;
      });
      if (wIdx !== words.length - 1) {
        clutter += " ";
      }
    });
    h.innerHTML = clutter;
  }

  const startAnimation = (tl: any) => {
    tl.to(sectionRef.current, {
      opacity: 1,
      duration: 0.3,
    });
    tl.to(contactUsRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "circ.out",
      delay: 0.3,
      y: 0,
    });
    tl.to(".salesRep", {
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
        bookDemoRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "circ.out",
          delay: 0.3,
        },
        "-=1"
      )
      .to(
        sectionCardRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "circ.out",
          delay: 0.3,
        },
        "-=1"
      );
  };

  useEffect(() => {
    if (loading) return;

    const section = sectionRef.current;
    if (!section) return;

    splitText();

    gsap.set(
      [
        headingRef.current,
        paragraphRef.current,
        contactUsRef.current,
        bookDemoRef.current,
        sectionCardRef.current,
      ],
      {
        opacity: 0,
        y: 30,
      }
    );
    gsap.set(sectionRef.current, {
      opacity: 0,
    });

    gsap.set(".salesRep ", {
      filter: "blur(8px)",
      opacity: 0,
    });

    const masterTimeline = gsap.timeline();

    ScrollTrigger.create({
      trigger: section,
      start: "top 38%",
      end: "bottom 0%",
      id: "salesRep ",
      onEnter: () => {
        startAnimation(masterTimeline);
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

  if (loading) {
    return (
      <>
        <section className="w-full bg-[#0B0E13] text-white pt-36 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
            <div className="text-white">Loading contact form...</div>
          </div>
        </section>
        <CTA />
      </>
    );
  }

  return (
    <>
      <section
        ref={sectionRef}
        className="w-full bg-[#0B0E13] text-white pt-36 px-6"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p
              ref={contactUsRef}
              className="text-[18px] text-[#38CFFF] font-[800] mb-2"
            >
              {data.pageTitle}
            </p>
            <h2
              ref={headingRef}
              className="text-3xl md:text-[56px] font-[400] text-[#F4F6F8] leading-tight mb-6"
            >
              {data.pageSubTitle}
            </h2>
            <p
              ref={paragraphRef}
              className="text-[20px] sm:text-[28px] font-semibold text-[#B1BDD2] pb-8"
            >
              {data.pageDescription}
            </p>

            <div
              ref={bookDemoRef}
              className="border border-[#1E2634] rounded-xl p-4 pb-6 flex flex-col items-start gap-4 max-w-lg"
            >
              <div className="text-[18px] text-white flex flex-wrap gap-2">
                {data.emailText}{" "}
                <a
                  href={`mailto:${data.email}`}
                  className="text-white font-medium hover:underline flex justify-between gap-2 transition"
                >
                  {data.email}{" "}
                  <img src="/top-left.svg" className="w-7 h-7" alt="" />
                </a>
              </div>
              <a
                href={data.bookingButton?.link || "#"}
                className="bg-[#3D8BFF] text-white px-4 min-w-[231px] text-center font-bold py-3 block rounded-full text-[18px] transition whitespace-nowrap"
              >
                {data.bookingButton?.text || "Book a demo"}
              </a>
            </div>
          </div>
          <div
            ref={sectionCardRef}
            className="p-6 md:p-8 rounded-2xl shadow-xl border border-[#1E2634]"
            style={{
              background:
                "radial-gradient(63.03% 43.36% at 97.7% 98.07%, rgba(56, 207, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
            }}
          >
            <ContactFormFields />
            <p className="text-[16px] sm:text-[18px] text-[#F4F6F8] mt-4 text-center sm:px-8">
              {data.submitDescription}
            </p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
