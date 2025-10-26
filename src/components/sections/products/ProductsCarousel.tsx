

import { useCallback, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { productsSlides as slides } from "../../../data/productsSlides";

import type { Swiper as SwiperType } from "swiper";
import CustomCursor from "../../shared/CustomCursor";
import SlideText from "../../shared/SlideText";


export default function FullWidthRotateCarousel() {
    const [hovering, setHovering] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleSlideTransform = useCallback((swiper: SwiperType) => {
        const isMobile = window.innerWidth < 768;
        const isLarge = window.innerWidth > 1440;


        swiper.slides.forEach((slideEl) => {
            const el = slideEl as HTMLElement & { progress: number };
            const progress = el.progress ?? 0;
            const rotate = progress * 10;
            const dd = isMobile ? 28 : isLarge ? 60 : 50
            const translateY = Math.abs(progress) * dd;
            slideEl.style.transform = `rotate(${-rotate}deg) translateY(${translateY}px)`;
            slideEl.style.transition = "transform 0.5s";
        });
    }, []);
    const handleSetTransition = useCallback((swiper: SwiperType, transition: number) => {
        swiper.slides.forEach((slideEl) => {
            // (slideEl as HTMLElement).style.transition = `transform ${transition}ms`;
            (slideEl as HTMLElement).style.transition = `transform ${transition}ms `;

        });
    }, []);
    return (
        <>
            <div
                className="w-full overflow-hidden products-carousel relative cursor-none"
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
            >
                {/* --- Swiper --- */}
                <Swiper
                    slidesPerView={3}
                    centeredSlides={true}
                    spaceBetween={150}
                    loop={true}
                    touchEventsTarget="wrapper"
                    watchSlidesProgress={true}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    onProgress={handleSlideTransform}
                    onSetTransition={handleSetTransition} // ✅ using local function
                    breakpoints={{
                        0: {
                            slidesPerView: 1.5,      // show only one slide
                            spaceBetween: 50,
                        },
                        768: {
                            slidesPerView: 2,      // desktop default
                            spaceBetween: 150,
                        },
                        1024: {
                            slidesPerView: 3,      // desktop default
                            spaceBetween: 150,
                        },
                    }}
                >
                    {slides.map((slide, index) => (
                        <SwiperSlide key={`${slide.id}-${index}`} className="flex justify-center mb-8 lg:mb-[100px]">
                            <img
                                src={slide.image}
                                alt={slide.title}
                                className="w-full aspect-434/620 object-cover pointer-events-none image-not-selectable"

                            />
                        </SwiperSlide>
                    ))}
                </Swiper>


                {/* --- Custom Cursor --- */}
                <CustomCursor active={hovering} size={100} color="white" />
            </div>

            <div className="text-center lg:-mt-[50px]">
                <SlideText activeIndex={activeIndex} slides={slides} />
            </div>
        </>
    );
}
