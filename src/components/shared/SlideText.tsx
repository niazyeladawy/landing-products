import { motion, AnimatePresence, type Variants } from "framer-motion";

const headingVariants: Variants = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] } },
  exit: { y: -40, opacity: 0, transition: { duration: 0.4, ease: [0.42, 0, 1, 1] } },
};

const paragraphVariants: Variants = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.6, delay: 0.2, ease: [0.42, 0, 0.58, 1] } },
  exit: { y: -60, opacity: 0, transition: { duration: 0.4, delay: 0.4, ease: [0.42, 0, 1, 1] } },
};
export default function SlideText({ activeIndex, slides }: { activeIndex: number; slides: { title: string; description: string }[] }) {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={activeIndex}
                initial="initial"
                animate="animate"
                exit="exit"
                className=" text-center mb-10"
            >
                <motion.h3 variants={headingVariants} className="text-2xl lg:text-4xl mb-5 ">
                    {slides[activeIndex].title}
                </motion.h3>
                <motion.p variants={paragraphVariants} className="lg:text-2xl  text-gray lg:max-w-1/3 mx-auto">
                    {slides[activeIndex].description}
                </motion.p>
            </motion.div>
        </AnimatePresence>
    );
}
