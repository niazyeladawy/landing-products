import { useEffect, useRef, useState } from "react";

interface CustomCursorProps {
  active: boolean;
  size?: number;
  color?: string;
}

export default function CustomCursor({ active, size = 100, color = "red" }: CustomCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Check if viewport is desktop size (>= 1024px)
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);

    checkDesktop();
    window.addEventListener("resize", checkDesktop);

    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  useEffect(() => {
    if (!active || !isDesktop) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${e.clientX - size / 2}px, ${e.clientY - size / 2
        }px, 0)`;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [active, size, isDesktop]);

  if (!active || !isDesktop) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-9999 flex items-center justify-center rounded-full shadow"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        top: 0,
        left: 0,
      }}
    >
      <span className="text-xl select-none">Drag</span>
    </div>
  );
}
