import React from "react";
import HeroShapes from "./HeroShapes";

const positions = [
  { x: 70, y: -90, power: 0.95, type: "emoji", content: "😲" },
  { x: 50, y: -130, power: 0.9, type: "shape" },
  { x: 130, y: -80, power: 0.9, type: "shape" },
  {
    x: 670,
    y: -100,
    power: 1.2,
    type: "emoji",
    content: "😺",
  },
  { x: 710, y: -150, power: 0.9, type: "shape" },
  { x: 620, y: -100, power: 0.9, type: "shape" },
  { x: 670, y: -30, power: 0.9, type: "shape" },
  {
    x: -50,
    y: -30,
    power: 1.1,
    type: "emoji",
    content: "🥳",
  },
  { x: 10, y: -20, power: 0.9, type: "shape" },
  { x: -50, y: -80, power: 0.9, type: "shape" },
];

export default function Hero() {
  return (
    <div className="min-h-screen relative flex flex-col justify-center items-center text-center bg-base-200 overflow-hidden">
      <button className="btn btn-outline rounded-full px-6 py-1 mb-10 flex gap-2 items-center z-10">
        🆕 Now Available – New Feature Lorem
      </button>

      <div className="relative z-10">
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

        <HeroShapes positions={positions} />

        <p className="max-w-2xl mt-8 opacity-80 z-10">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt,
          molestiae earum odit minus est accusamus placeat quae distinctio
          tempore culpa vero ratione adipisci ut tempora assumenda dicta
          cupiditate perferendis quod!
        </p>
      </div>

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
