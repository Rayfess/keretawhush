import React from "react";
import FloatingShapes from "./HeroShapes";

const Hero = () => {
  return (
    <div className="min-h-screen relative text-center bg-base-200 ">
      <button className="btn-circle btn-outline btn px-52 mt-5 text-nowrap">
        <span>🆕</span>
        <p>Now Avaiable - New Feature Lorem</p>
      </button>

      <FloatingShapes />

      <h1 className="text-6xl font-bold leading-[1.1]">
        Make <span className="text-gray-500">Awesome</span> Application With{" "}
        <span className="font-black">Lenwy</span>
      </h1>

      <p className="max-w-2xl mx-auto mt-6 text-lg opacity-80">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi.
        Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla.
      </p>

      <div className="mt-8 flex justify-center gap-4">
        <button className="btn btn-dark px-6 rounded-xl">Get Started →</button>
        <button className="btn px-6 rounded-xl">View Documentation</button>
      </div>

      <div className="flex justify-center gap-10 mt-16 opacity-80">
        <p>⚙ Easy Setup</p>
        <p>⏱ 24/7 Support</p>
        <p>📡 RESTFul APIs</p>
        <p>🔐 Secured E2E</p>
      </div>
    </div>
  );
};

export default Hero;
