import { useEffect, useRef, useState } from "react";

let dropId = 0;

interface Droplet {
  id: number;
  x: number;
  y: number;
  size: number;
}

/**
 * Fixed-position overlay that spawns small creamy "milk droplets" as the
 * pointer moves, which drip downward and fade out. Drop this once near the
 * top of a page (e.g. right after <Hero />)   it renders nothing visible
 * until the pointer moves.
 *
 * Respects prefers-reduced-motion by disabling itself entirely.
 */
export default function MilkCursorTrail() {
  const [drops, setDrops] = useState<Droplet[]>([]);
  const lastSpawn = useRef<number>(0);
  const enabledRef = useRef<boolean>(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    enabledRef.current = !media.matches;

    function handleMove(e: PointerEvent) {
      if (!enabledRef.current) return;

      const now = performance.now();
      // throttle spawns so the trail feels intentional, not spammy
      if (now - lastSpawn.current < 55) return;
      lastSpawn.current = now;

      const id = dropId++;
      const size = 5 + Math.random() * 7;

      setDrops((prev) => [
        ...prev.slice(-24), // cap concurrent droplets
        { id, x: e.clientX, y: e.clientY, size },
      ]);

      window.setTimeout(() => {
        setDrops((prev) => prev.filter((d) => d.id !== id));
      }, 700);
    }

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <>
      <style>{`
        @keyframes milk-drip {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.85;
          }
          70% {
            opacity: 0.45;
          }
          100% {
            transform: translate(-50%, calc(-50% + 36px)) scale(0.25);
            opacity: 0;
          }
        }
        .milk-drop {
          position: fixed;
          pointer-events: none;
          border-radius: 50% 50% 50% 60% / 60% 60% 40% 40%;
          background: radial-gradient(circle at 32% 30%, #ffffff, #f4efe3 75%);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
          animation: milk-drip 0.7s ease-out forwards;
          z-index: 9999;
        }
        @media (prefers-reduced-motion: reduce) {
          .milk-drop {
            display: none;
          }
        }
      `}</style>
      {drops.map((d) => (
        <span
          key={d.id}
          className="milk-drop"
          style={{
            left: d.x,
            top: d.y,
            width: d.size,
            height: d.size,
          }}
        />
      ))}
    </>
  );
}