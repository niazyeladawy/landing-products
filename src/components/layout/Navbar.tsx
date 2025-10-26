import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "News", href: "#news" },
    { name: "Services", href: "#services" },
    { name: "Our Team", href: "#team" },
    { name: "Make Enquiry", href: "#enquiry" },
    { name: "Services & Benefits", href: "#benefits" },
];

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

   const wrapperRef = useRef<HTMLDivElement>(null);

useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (!menuOpen) return;

        // Use event.composedPath() for more robust detection
        const path = event.composedPath ? event.composedPath() : (event as any).path || [];
        if (wrapperRef.current && !path.includes(wrapperRef.current)) {
            setMenuOpen(false);
        }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
}, [menuOpen]);

    return (
        <header className="fixed top-0 left-0 w-full z-50 lg:p-5" ref={wrapperRef} >
            <nav className="w-full mx-auto px-6 lg:px-12 flex items-center justify-between py-4 lg:py-6 bg-white shadow-md">
                {/* Left: Contact on mobile, Menu on desktop */}
                <div className="flex items-center gap-4 lg:gap-8">
                    <a
                        href="#contact"
                        className="px-4 py-2.5 border border-black text-black flex items-center gap-2.5 transition-all duration-300 hover:bg-black hover:text-white hover:gap-3 lg:hidden"
                    >
                        Contact Us
                        <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.75 7.75L0.75 7.75M18.75 7.75L12 14.75M18.75 7.75L12 0.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>

                    <ul className="hidden lg:flex items-center gap-5 text-black">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex items-center gap-4">
                    <a
                        href="#contact"
                        className="hidden lg:flex px-4 py-2.5 border border-black text-black   items-center gap-2.5 transition-all duration-300 hover:bg-black hover:text-white hover:gap-3"
                    >
                        Contact Us
                        <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.75 7.75L0.75 7.75M18.75 7.75L12 14.75M18.75 7.75L12 0.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>

                    <button
                        className="lg:hidden flex flex-col justify-center w-11 h-11 bg-[#F9F4EE] items-center"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >


                        {
                            !menuOpen ? <svg width="22" height="15" viewBox="0 0 22 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <line y1="0.5" x2="22" y2="0.5" stroke="#221F20" />
                                <line x1="2" y1="7.5" x2="20" y2="7.5" stroke="#221F20" />
                                <line y1="14.5" x2="22" y2="14.5" stroke="#221F20" />
                            </svg> :
                                <i className="inline-block w-5.5"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg></i>
                        }
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Slide Down */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        ref={menuRef}
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden lg:hidden relative -top-px"
                    >
                        <ul className="flex flex-col items-start gap-4 px-6 pb-6 bg-white shadow-md">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="block py-2 text-black transition-colors duration-200"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
