export default function HeroShapes({ positions }) {
  return (
    <>
      {positions.map((item, i) => (
        <div
          key={i}
          className="pointer-events-none absolute"
          style={{
            transform: `translate(${item.x}px, ${item.y}px) scale(${item.power})`,
          }}
          ref={(el) => {
            const target = document.getElementById(item.target);
            if (target && el) {
              const rect = target.getBoundingClientRect();
              el.style.left = `${rect.left + rect.width / 2}px`;
              el.style.top = `${rect.top + window.scrollY}px`;
            }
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
    </>
  );
}
