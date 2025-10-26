'use client'

import { motion } from "framer-motion"
import ProductsCarousel from './ProductsCarousel'

export default function Products() {
    const headingDuration = 0.5 // faster
    return (
        <section
            aria-label="Products"
            className="py-20 lg:py-[135px] overflow-hidden"
        >
            <div className="figma-container">
                <div className="text-center mb-8 lg:mb-[100px]">
                    {/* Heading Animation */}
                    <motion.h2
                        className="text-2xl sm:text-3xl lg:text-5xl mb-4 lg:mb-7.5 text-black"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: headingDuration, ease: "easeOut" }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        Quality Products
                    </motion.h2>

                    {/* Paragraph Animation: delayed until heading finishes */}
                    <motion.p
                        className="lg:max-w-[750px] mx-auto text-gray-600 sm:text-base lg:text-2xl leading-relaxed"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.5, // animation duration
                            ease: "easeOut",
                            delay: 0.2, // show earlier
                        }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </motion.p>

                </div>
            </div>

            <ProductsCarousel />
        </section>
    )
}
