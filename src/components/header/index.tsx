"use client";
import "@/components/header/style.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import AnimatedGradientButton from "../animation/button";
import { useAppContext } from "@/context/AppContext";
const WebHeader: React.FC = () => {
  const [show, setShow] = useState("top");
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { headerData, loading } = useAppContext();

  const data: any = headerData;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const controlNavbar = () => {
    if (window.scrollY > 200)
      if (window.scrollY > lastScrollY && !mobileMenu) setShow("show");
      else {
        setShow("top");
      }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenu(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleNavigation = () => {
    router.push("/contact-us");
  };

  const openMobileMenu = () => setMobileMenu((mobileMenu) => !mobileMenu);

  return (
    <header className={`header z-20 ${mobileMenu ? "mobileView" : ""} `}>
      <div className="container mx-auto ">
        <div
          className={`flex w-full items-center justify-between ${show} px-2 sm:px-4`}
        >
          <div className="logo">
            <Link href="/">
              <img
                src={data.logo?.asset?.url || "./logo.svg"}
                alt="Company Logo"
                onError={(e) => {
                  // Fallback if image fails to load
                  e.currentTarget.src = "./logo.svg";
                }}
              />
            </Link>
          </div>
          <ul className="menuItems">
            <li
              className="menuItem"
              onClick={() => mobileMenu && setMobileMenu(false)}
            >
              <Link
                className={` ${pathname === "/about-us" ? "active" : ""}`}
                href="/about-us"
              >
                {data?.aboutUsButton?.text}
              </Link>
            </li>
            <li
              className="menuItem"
              onClick={() => mobileMenu && setMobileMenu(false)}
            >
              <Link
                className={` ${pathname === "/solutions" ? "active" : ""}`}
                href="/solutions"
              >
                {data?.solutionButton?.text}
              </Link>
            </li>
            <li className="hidden sm:inline">
              <AnimatedGradientButton
                text={data?.letTalkButton?.text}
                onClick={handleNavigation}
                icon={<FaArrowRight />}
                className={"shadow-[-4px_0_12px_0_rgba(30,38,52,0.10)]!"}
                borderColor={"#B1BDD2"}
                leftColor={"#59729B"}
                rightColor={"#1E2634"}
              />
            </li>
          </ul>

          <div className="mobileMenuItems">
            <div className="mobile-menu">
              <AnimatedGradientButton
                text="Let's Talk"
                onClick={handleNavigation}
                icon={<FaArrowRight size={14} />}
                className={
                  "shadow-[-4px_0_12px_0_rgba(30,38,52,0.10)]!  px-[16px]! text-[14px]!"
                }
                borderColor={"#B1BDD2"}
                leftColor={"#59729B"}
                rightColor={"#1E2634"}
              />
              {mobileMenu ? (
                <img src="./menu-btn-2.png" alt="" onClick={openMobileMenu} />
              ) : (
                <img src="./menu-btn.png" alt="" onClick={openMobileMenu} />
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default WebHeader;
