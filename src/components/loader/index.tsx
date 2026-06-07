"use client";
import React from "react";
import Lottie from "lottie-react";
import loaderAnimation from "../../../public/Lottie/loader/loader.json";

const PageLoader = ( ) => {
  return (
     <div className="fixed inset-0 flex items-center justify-center bg-[#0B0E13] z-50">
      <Lottie animationData={loaderAnimation}  style={{ width: "200px", height: "200px" }} />
    </div>
  );
};

export default PageLoader;