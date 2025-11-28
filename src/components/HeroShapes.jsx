import { useEffect } from "react";

export default function FloatingShapes() {
  useEffect(() => {
    const elements = document.querySelectorAll(".floating");
    elements.forEach((el) => {
      const randomX = Math.random() * 40 - 20;
      const randomY = Math.random() * 20 - 10;
      const rotate = Math.random() * 20 - 10;

      el.animate(
        [
          { transform: "translate(0,0)" },
          {
            transform: `translate(${randomX}px, ${randomY}px) rotate(${rotate}deg)`,
          },
          { transform: "translate(0,0)" },
        ],
        {
          duration: 3000 + Math.random() * 2000,
          iterations: Infinity,
          easing: "ease-in-out",
        }
      );
    });
  }, []);

  return (
    <div className="absolute inset-0 flex justify-center items-center gap-4 opacity-70 pointer-events-none">
      <div className="floating w-3 h-3 bg-gray-300 rounded-sm"></div>
      <div className="floating w-4 h-4 bg-gray-200 rounded-sm"></div>
      <span className="floating text-4xl">😲</span>
      <span className="floating text-4xl">😺</span>
      <span className="floating text-4xl">🥳</span>
    </div>
  );
}
