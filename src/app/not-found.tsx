"use client"; 
import AnimatedGradientButton from "@/components/animation/button";
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B0E13] text-white text-center px-4">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-6">Oops! The page you’re looking for doesn’t exist.</p>
      <div className="flex justify-center flex-col items-center ">
        <AnimatedGradientButton navigateTo="/" onClick={() => console.log("clicked")} borderColor={"#3D8BFF"} rippleColor={"#38CFFF"} text="  Go Back Home" icon={<img src="/send-message.svg" alt="" />} />
      </div>
    </div>
  );
}
