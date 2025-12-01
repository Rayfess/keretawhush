import React from "react";
import HeroShapes from "./HeroShapes";
import {
  positionsDesktop,
  positionsMobile,
  positionsTablet,
} from "../constants/positions";

export default function Hero() {
  return (
    <div className="bg-base-200 min-h-screen relative flex flex-col justify-center items-center text-center overflow-hidden py-10">
      <button className="btn btn-outline rounded-full px-6 py-1 mt-20 lg:mt-0 lg:mb-20 mb-15 flex gap-2 items-center z-10">
        🆕 Now Available – New Feature Lorem
      </button>

      <div className="relative z-10">
        {/* Mobile */}
        <div className="flex flex-col text-center font-bold leading-tight tracking-tight gap-1 md:hidden">
          <h3 className="text-3xl">Make</h3>
          <h1 className="text-4xl ">Awesome</h1>
          <h1 className="text-4xl">Application</h1>
          <h3 className="text-3xl">With</h3>
          <h1 className="text-6xl font-black">Lenwy</h1>
        </div>

        {/* Tab */}
        <div className="hidden md:flex lg:hidden flex-col font-bold leading-tight tracking-tight text-center gap-3">
          <h3 className="text-4xl">Make</h3>
          <h1 className="text-5xl ">Awesome</h1>
          <h1 className="text-5xl">Application</h1>
          <h3 className="text-4xl">With</h3>
          <h1 className="text-7xl font-black">Lenwy</h1>
        </div>

        {/* Lg */}
        <div className="hidden lg:flex gap-10 font-bold leading-[1.15] tracking-tight items-end">
          <div>
            <h3 className="text-2xl w-fit">Make</h3>
            <h1 className="text-4xl  ms-5 w-fit">Awesome</h1>
          </div>
          <div>
            <h1 className="text-4xl w-fit me-3">Application</h1>
            <h3 className="text-2xl w-fit ms-auto">With</h3>
          </div>
          <h1 className="font-black text-6xl">Lenwy</h1>
        </div>

        <HeroShapes positions={positionsMobile} className="hidden md:hidden" />
        <HeroShapes
          positions={positionsTablet}
          className="hidden md:block lg:hidden"
        />
        <HeroShapes positions={positionsDesktop} className="hidden lg:block" />

        <p className="md:max-w-2xl max-w-sm  mt-8 opacity-80 z-10">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt,
          molestiae earum odit minus est accusamus placeat quae distinctio
          tempore culpa vero ratione adipisci ut tempora assumenda dicta
          cupiditate perferendis quod!
        </p>
      </div>

      <div className="flex gap-4 mt-8 z-10">
        <button className="btn btn-neutral rounded-md px-8">
          Get Started →
        </button>
        <button className="btn btn-outline rounded-md px-8">
          View Documentation
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-10 mt-16 opacity-80 text-sm z-10">
        <p>⚙ Easy Setup</p>
        <p>⏱ 24/7 Support</p>
        <p>📡 RESTFul APIs</p>
        <p>🔐 Secured E2E</p>
      </div>
    </div>
  );
}
