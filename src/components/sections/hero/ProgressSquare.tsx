import React, { useEffect, useRef, useState } from "react";

interface SquareProgressProps {
  size?: number;
  strokeWidth?: number;
  duration?: number;
  keyProp?: number;
  color?: string;
}

const SquareProgress: React.FC<SquareProgressProps> = ({
  size = 138,
  strokeWidth = 7,
  duration = 7,
  keyProp,
  color = "white",
}) => {
  const pathRef = useRef<SVGPathElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStart(true), 20); // small delay
    return () => clearTimeout(timer);
  }, [keyProp, size]); // trigger on keyProp or size change

  const half = size / 2;
  const path = `
    M ${half},0
    L ${size},0
    L ${size},${size}
    L 0,${size}
    L 0,0
    L ${half},0
  `;

  const pathLength = 4 * size;

  return (
    <svg width={size} height={size}>
      <path
        ref={pathRef}
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="butt"
        strokeDasharray={pathLength}
        strokeDashoffset={start ? 0 : pathLength}
        style={{
          transition: start ? `stroke-dashoffset ${duration}s linear` : "none",
          shapeRendering: "crispEdges",
          vectorEffect: "non-scaling-stroke",
        }}
      />
    </svg>
  );
};

export default SquareProgress;
