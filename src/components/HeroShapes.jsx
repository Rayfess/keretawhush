import { useEffect } from "react";

export default function HeroShapes() {
  const positions = [
    { x: -250, y: -80, power: 1.3, content: "😲", type: "emoji" },
    { x: 180, y: -120, power: 1.4, content: "😺", type: "emoji" },
    { x: -150, y: 120, power: 1.2, content: "🥳", type: "emoji" },
    { x: 40, y: 60, power: 0.9, content: "square-small", type: "shape" },
    { x: -50, y: -20, power: 1.6, content: "square-md", type: "shape" },
  ];

  useEffect(() => {
    const items = document.querySelectorAll(".random-shape");

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;

      items.forEach((item) => {
        const depth = item.getAttribute("data-depth");
        item.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {positions.map((p, i) => (
        <div
          key={i}
          data-depth={p.power}
          className="random-shape absolute"
          style={{
            left: `calc(50% + ${p.x}px)`,
            top: `calc(50% + ${p.y}px)`,
          }}
        >
          {p.type === "emoji" && <span className="text-5xl">{p.content}</span>}
          {p.type === "shape" && (
            <div
              className={`${
                p.content === "square-md" ? "w-4 h-4" : "w-3 h-3"
              } bg-gray-300 rounded-sm`}
            ></div>
          )}
        </div>
      ))}
    </div>
  );
}
