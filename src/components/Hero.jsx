import React from "react";
import HeroShapes from "./HeroShapes";

export default function Hero() {
  return (
    <div className="min-h-screen relative flex flex-col justify-center items-center text-center bg-base-200 overflow-hidden">
      <button className="btn btn-outline rounded-full px-6 py-1 mb-10 flex gap-2 items-center z-10">
        🆕 Now Available – New Feature Lorem
      </button>

      <div className="font-bold leading-[1.15] tracking-tight z-10 flex gap-10 relative">
        <div>
          <h3 className="text-2xl w-fit">Make</h3>
          <h1 className="text-4xl text-gray-200 ms-5 w-fit">Awesome</h1>
        </div>
        <div>
          <h1 className="text-4xl w-fit me-3">Application</h1>
          <h3 className="text-2xl w-fit ms-auto">With</h3>
        </div>
        <h1 className="font-black text-6xl">Lenwy</h1>
      </div>

      <HeroShapes />

      <p className="max-w-xl mt-6 text-lg opacity-80 z-10">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt,
        molestiae earum odit minus est accusamus placeat quae distinctio tempore
        culpa vero ratione adipisci ut tempora assumenda dicta cupiditate
        perferendis quod!
      </p>

      <div className="flex gap-4 mt-8 z-10">
        <button className="btn btn-dark rounded-xl px-8">Get Started →</button>
        <button className="btn rounded-xl px-8">View Documentation</button>
      </div>

      <div className="flex gap-10 mt-16 opacity-80 text-sm z-10">
        <p>⚙ Easy Setup</p>
        <p>⏱ 24/7 Support</p>
        <p>📡 RESTFul APIs</p>
        <p>🔐 Secured E2E</p>
      </div>
    </div>
  );
}
