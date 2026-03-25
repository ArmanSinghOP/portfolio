import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "Talk Tube",
        category: "RAG Chatbot",
        description: "An AI-powered chatbot that allows users to ask context-aware questions about any YouTube video with captions, providing instant, accurate answers.",
        tech: ["Python", "Streamlit", "LangChain", "Google Generative AI"],
        githubLink: "https://github.com/ArmanSinghOP/talktube",
        demoLink: "https://talktube-20.streamlit.app/",
    },
    {
        title: "Shelf Guardian",
        category: "Inventory Management",
        description: "Implemented a retrieval-augmented generation (RAG) pipeline connecting the LLM with a PostgreSQL database to generate expiry-based insights and personalized suggestions.",
        tech: ["Python", "LangGraph", "PostgreSQL", "FastAPI", "LLM"],
        githubLink: "https://github.com/ArmanSinghOP/shelfguardian",
        demoLink: "#",
    },
    {
        title: "Personal Portfolio",
        category: "Portfolio",
        description: "A minimalist portfolio website designed to showcase creative work with elegance and style.",
        tech: ["Antigravity", "React", "Motion", "Vite"],
        githubLink: "https://github.com/ArmanSinghOP/portfolio#",
        demoLink: "#",
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 md:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <span className="text-gray-500 text-sm tracking-[0.3em] uppercase block mb-4">My Work</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Selected Projects</h2>
                </motion.div>

                <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.1 }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.15,
                            },
                        },
                    }}
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, scale: 0.95, y: 20 },
                                visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
                            }}
                            className="group relative bg-white border border-gray-200 p-8 lg:p-10 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="mb-8">
                                <span className="text-xs font-bold text-gray-500 tracking-widest uppercase block mb-3">
                                    {project.category}
                                </span>
                                <h3 className="text-2xl font-serif font-bold mt-3 mb-4 text-gray-900 group-hover:text-gray-600 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 leading-loose mb-6 text-sm">
                                    {project.description}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.tech.map((t) => (
                                    <span key={t} className="text-xs text-gray-400 font-mono">
                                        #{t}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-6 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <a href={project.githubLink} className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors" target="_blank" rel="noopener noreferrer">
                                    <Github size={16} /> Code
                                </a>
                                <a href={project.demoLink} className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors" target="_blank" rel="noopener noreferrer">
                                    <ExternalLink size={16} /> Live Demo
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
