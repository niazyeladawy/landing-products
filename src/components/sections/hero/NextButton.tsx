import { AnimatePresence, motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import SquareProgress from "./ProgressSquare";

interface NextButtonProps {
  onClick: () => void;
  currentSlide?: number;
  totalSlides?: number;
  duration?: number;
  images: string[];
  nextIndex: number;
}

const NextButton: React.FC<NextButtonProps> = ({
  onClick,
  currentSlide = 1,
  totalSlides = 4,
  duration = 10,
  images,
  nextIndex,
}) => {
  const [progressKey, setProgressKey] = useState(0);
  const [showProgress, setShowProgress] = useState(true);
  const [animating, setAnimating] = useState(false);
  const [visibleImage, setVisibleImage] = useState(images[nextIndex]); // start with next slide image
  const [progressSize, setProgressSize] = useState({ size: 138, strokeWidth: 15 });

  // Responsive progress size
  useEffect(() => {
    const updateSize = () => {
      setProgressSize(
        window.innerWidth < 768
          ? { size: 100, strokeWidth: 10 }
          : { size: 138, strokeWidth: 15 }
      );
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleClick = () => {
    if (animating) return;

    // 🔹 show next image instantly for reveal
    setVisibleImage(images[nextIndex]);
    setAnimating(true);
    setShowProgress(false);

    // 🔹 change main slide immediately
    onClick();

    // after animation finishes, reset progress
    setTimeout(() => {
      setAnimating(false);
      setProgressKey((p) => p + 1);
      setShowProgress(true);
    }, 1000);
  };

  return (
    <div className="absolute bottom-[65px] left-[25px] lg:bottom-[65px] lg:left-[135px] flex items-center gap-7.5 z-10 ">
      {/* Progress indicator */}
      <div className="absolute top-0 left-0 z-50">
        {showProgress && (
          <SquareProgress
            size={progressSize.size}
            strokeWidth={progressSize.strokeWidth}
            duration={duration}
            keyProp={progressKey}
            color="white"
          />
        )}
      </div>

      {/* Button with reveal animation */}
      <div className="flex items-center justify-center outline outline-light30 -outline-offset-4 relative w-[100px] lg:w-[138px] aspect-square progress-container">
        <button
          onClick={handleClick}
          className="next-button relative overflow-hidden w-[75px] lg:w-[90px] aspect-square flex items-center justify-center cursor-pointer z-51"
        >
          {/* Base image (already next) */}
          <img
            src={visibleImage}
            alt="Next slide preview"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Reveal overlay */}
          <AnimatePresence>
            {animating && (
              <motion.div
                key={`reveal-${nextIndex}`}
                className="absolute inset-0 z-20"
                initial={{ clipPath: "inset(50% 0% 50% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
                transition={{ duration: 1, ease: "easeInOut" }}
                style={{
                  backgroundImage: `url(${images[nextIndex]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            )}
          </AnimatePresence>

          <span className="z-10 text-white font-medium">Next</span>
        </button>
      </div>

      {/* Slide counter */}
      <div className="text-light flex items-center gap-4 relative ps-8">
        <AnimatePresence initial={false}>
          <motion.span
            key={currentSlide}
            className="absolute top-0 left-0 w-full"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {currentSlide.toString().padStart(2, "0")}
          </motion.span>
        </AnimatePresence>

        <span className="relative w-[100px] lg:w-[138px] h-px bg-light rounded-2xl" />
        <span>{totalSlides.toString().padStart(2, "0")}</span>
      </div>
    </div>
  );
};

export default NextButton;
