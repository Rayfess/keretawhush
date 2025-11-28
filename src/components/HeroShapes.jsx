const positions = [
  { x: -240, y: -155, power: 1.3, content: "😲", type: "emoji" },
  { x: -305, y: -170, power: 0.9, content: "square-small", type: "shape" },
  { x: -170, y: -125, power: 1.6, content: "square-md", type: "shape-fill" },

  { x: 320, y: -170, power: 1.4, content: "😺", type: "emoji" },
  { x: 250, y: -170, power: 0.9, content: "square-small", type: "shape" },
  { x: 340, y: -100, power: 0.9, content: "square-small", type: "shape" },
  { x: 340, y: -230, power: 1.6, content: "square-md", type: "shape-fill" },

  { x: -350, y: -25, power: 1.2, content: "🥳", type: "emoji" },
  { x: -350, y: 30, power: 0.9, content: "square-small", type: "shape" },
  { x: -410, y: -15, power: 1.6, content: "square-md", type: "shape-fill" },
];

export default function HeroShapes() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {positions.map((item, index) => (
        <div
          key={index}
          className="absolute"
          style={{
            left: `calc(50% + ${item.x}px)`,
            top: `calc(50% + ${item.y}px)`,
            transform: `scale(${item.power})`,
          }}
        >
          {item.type === "emoji" && (
            <span className="text-4xl select-none">{item.content}</span>
          )}

          {item.type === "shape" && (
            <div className="border border-neutral-content rounded-md size-10"></div>
          )}

          {item.type === "shape-fill" && (
            <div className="border border-neutral-content rounded-sm w-7 h-3"></div>
          )}
        </div>
      ))}
    </div>
  );
}
