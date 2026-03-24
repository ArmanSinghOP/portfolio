import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

const About = () => {
    return (
        <section id="about" className="py-24 md:py-32 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.3 }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.3,
                            },
                        },
                    }}
                    className="grid md:grid-cols-2 gap-14 lg:gap-24 items-center"
                >
                    {/* Image Section */}
                    <motion.div 
                        variants={{
                            hidden: { opacity: 0, x: -50 },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
                        }}
                        className="relative"
                    >
                        <div className="aspect-square bg-gray-200 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition duration-500">
                            {/* Replace src with your image */}
                            <img
                                src={profile}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Decorative Border */}
                        <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gray-300 -z-10 hidden md:block" />
                    </motion.div>

                    {/* Content Section */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, x: 50 },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
                        }}
                    >
                        <h2 className="text-3xl md:text-4xl font-serif mb-8 relative inline-block">
                            About Me
                            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gray-800"></span>
                        </h2>

                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            I am a passionate Data Science and Generative AI enthusiast with a strong
                            foundation in machine learning and intelligent systems. I specialize in
                            building agentic AI solutions and scalable applications that solve real-world
                            problems with innovation and precision.
                        </p>


                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            I focus on building systems that don’t just compute—but reason, generate, and act.{" "}
                            <span className="text-gray-900 font-serif italic">
                                The goal is simple: turn intelligence into something usable.
                            </span>{" "}
                            From generative models to agentic workflows, I create solutions driven by data and designed for real impact.
                        </p>

                        {/* Skills */}
                        <motion.div 
                            className="flex flex-wrap gap-3"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.1 }
                                }
                            }}
                        >
                            {["LangChain", "LangGraph", "Machine Learning", "Deep Learning", "Generative AI", "Python"].map((skill) => (
                                <motion.span
                                    key={skill}
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.8 },
                                        visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
                                    }}
                                    className="px-4 py-1 border border-gray-300 text-sm text-gray-600 tracking-wide rounded-full"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
