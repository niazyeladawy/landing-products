import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import NextButton from "./NextButton";
import { heroSlides as slides, type Slide } from "../../../data/heroSlides";
import AnimatedText from "../../shared/AnimatedText";


const HeroCarousel: React.FC = () => {
    const [index, setIndex] = useState(0);
    const [activeSlides, setActiveSlides] = useState<Slide[]>([slides[0]]);
    const [textVisible, setTextVisible] = useState(false);


    const nextSlide = useCallback(() => {
        const nextIndex = (index + 1) % slides.length;
        setIndex(nextIndex);

        // Keep only last 2 slides for animation layering
        setActiveSlides((prev) => {
            const newSlides = [...prev, slides[nextIndex]];
            if (newSlides.length > 2) newSlides.shift();
            return newSlides;
        });

        setTextVisible(false);
    }, [index]);


    useEffect(() => {
        const timer = setInterval(nextSlide, 10000);
        return () => clearInterval(timer);
    }, [nextSlide]); // now correct dependency

    const nextIndex = (index + 1) % slides.length;

    return (
        <section aria-label="Hero Carousel" role="region" className="relative h-svh w-full overflow-hidden bg-black">
            {activeSlides.map((slide, i) => {
                const isTop = i === activeSlides.length - 1;

                return (
                    <motion.div
                        key={slide.id}
                        className="absolute inset-0 flex items-center justify-center "
                        initial={isTop ? { clipPath: "inset(50% 0% 50% 0%)" } : {}}
                        animate={isTop ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
                        transition={isTop ? { duration: 1, ease: "easeInOut" } : {}}
                        onAnimationComplete={() => isTop && setTextVisible(true)} // trigger text after slide animation
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 flex flex-col justify-center  figma-container pt-[70px] pb-[210px] h-full">
                            {textVisible && (
                                <motion.div
                                    className="overflow-hidden "
                                    initial="hidden"
                                    animate="visible"
                                >

                                    <AnimatedText text={slide.title} className="text-light " />
                                    <div className="mt-4 lg:mt-6  lg:max-w-[500px]">
                                        <AnimatedText
                                            text={slide.description}
                                            className="leading-[110%] text-light text-[46px] lg:text-[64px] "
                                            delay={slide.title.split(" ").length * 0.15 + 0.2}
                                        />
                                    </div>

                                </motion.div>
                            )}

                            {/* NeAxt button */}
                            <NextButton
                                onClick={nextSlide}
                                duration={10}
                                currentSlide={index + 1}
                                totalSlides={slides.length}
                                images={slides.map(s => s.image)}  // pass all hero slide images
                                nextIndex={nextIndex} // 👈 add this

                            />
                        </div>
                    </motion.div>
                );
            })}
        </section>
    );
};

export default HeroCarousel;
