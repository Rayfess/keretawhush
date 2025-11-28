export default function HeroShapes({ positions, className }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {positions.map((item, i) => (
        <div
          key={i}
          className="absolute "
          style={{
            transform: `translate(${item.x}px, ${item.y}px) scale(${item.power})`,
          }}
        >
          {item.type === "emoji" && (
            <span className="text-4xl">{item.content}</span>
          )}
          {item.type === "shape" && (
            <div className="size-8 border border-neutral-content z-0 rounded-md"></div>
          )}
        </div>
      ))}
    </div>
  );
}
