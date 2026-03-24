import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const titles = ["Student", "Developer", "Data Science Enthusiast", "AI Enthusiast"];

const Hero = () => {
    const [titleIndex, setTitleIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let typingSpeed = isDeleting ? 30 : 100;
        const fullText = titles[titleIndex];

        if (!isDeleting && currentText === fullText) {
            typingSpeed = 2000;
        } else if (isDeleting && currentText === "") {
            typingSpeed = 500;
        }

        const timer = setTimeout(() => {
            if (!isDeleting && currentText === fullText) {
                setIsDeleting(true);
            } else if (isDeleting && currentText === "") {
                setIsDeleting(false);
                setTitleIndex((prev) => (prev + 1) % titles.length);
            } else {
                setCurrentText((prev) =>
                    isDeleting
                        ? prev.slice(0, -1)
                        : fullText.slice(0, prev.length + 1)
                );
            }
        }, typingSpeed);

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, titleIndex]);

    return (
        <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center relative px-6 pt-20">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.2,
                        },
                    },
                }}
                className="max-w-4xl flex flex-col items-center"
            >
                <motion.h2
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
                    }}
                    className="text-base md:text-lg font-light text-gray-500 mb-8 tracking-[0.3em] uppercase"
                >
                    Hello, I am
                </motion.h2>

                <motion.div
                    className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-10 text-gray-900 tracking-tight leading-none flex flex-wrap justify-center py-2"
                    variants={{
                        hidden: { opacity: 1 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.08,
                                delayChildren: 0.4,
                            },
                        },
                    }}
                >
                    {Array.from("Arman Singh").map((char, index) => (
                        <motion.span
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 50 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                            }}
                            className={char === " " ? "w-4 md:w-8" : "inline-block"}
                        >
                            {char}
                        </motion.span>
                    ))}
                </motion.div>

                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { delay: 1.2, duration: 0.8 } }
                    }}
                    className="text-2xl md:text-4xl font-light text-gray-800 mb-8 h-16 flex justify-center items-center"
                >
                    I am a <span className="font-semibold text-gray-900 ml-2">{currentText}</span>
                    <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="ml-1 text-gray-900 font-semibold"
                    >|</motion.span>
                </motion.div>

                <motion.p
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { delay: 1.5, duration: 0.8 } }
                    }}
                    className="text-lg md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-14 font-light text-center"
                >
                    A <span className="text-gray-900 italic font-serif">Data Science & Generative AI</span> enthusiast building <span className="text-gray-900 italic font-serif">agentic AI solutions</span> for real-world impact.
                </motion.p>

                <motion.a
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { delay: 1.8, duration: 0.8 } }
                    }}
                    href="#projects"
                    className="inline-block border-2 border-gray-900 px-10 py-4 text-xs tracking-[0.2em] hover:bg-gray-900 hover:text-white transition-all duration-300 transform hover:-translate-y-1 uppercase font-semibold"
                >
                    View Selected Works
                </motion.a>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-12 animate-bounce"
            >
                <ArrowDown size={24} className="text-gray-400" />
            </motion.div>
        </section>
    );
};

export default Hero;
