
import { useEffect, useMemo, useRef, useState } from "react";
import "./Footer.css";

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}


function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.getBoundingClientRect().width); 
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, width] as const;
}

type Props = {
  barWidth?: number;   
  gap?: number;        
  minHeight?: number;  
  maxHeight?: number;  
  seed?: number;
  animate?: boolean;
  className?: string;
};

export default function Footer({
  barWidth = 4,
  gap = 3,
  minHeight = 0.15,
  maxHeight = 1,
  seed = 7,
  animate = false,
  className = "",
}: Props) {
  const [ref, width] = useWidth<HTMLDivElement>();

  const count =
    width > 0 ? Math.max(1, Math.floor((width + gap) / (barWidth + gap))) : 0;

  const bars = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, (_, i) => {
      const t = count > 1 ? i / (count - 1) : 0.5;
      const envelope = 0.55 + 0.45 * Math.sin(t * Math.PI);
      const r = minHeight + rand() * (maxHeight - minHeight);
      return {
        height: r * envelope,
        delay: -rand() * 2,
      };
    });
  }, [count, seed, minHeight, maxHeight]);

  return (
    <footer className={`wave-footer ${className}`}>
      <div
        ref={ref}
        className="wave-footer__track"
        style={{ gap }}
        aria-hidden="true"
      >
        {bars.map((b, i) => (
          <span
            key={i}
            className={`wave-footer__bar${animate ? " is-animated" : ""}`}
            style={{
              width: barWidth,
              height: `${b.height * 100}%`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>
    </footer>
  );
}