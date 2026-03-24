import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Loader2 } from 'lucide-react';

const Contact = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    // ==========================================
    // GOOGLE FORM CONFIGURATION
    // Replace these values with your actual Google Form details
    // ==========================================
    const GOOGLE_FORM_ACTION_URL = "https://docs.google.com/forms/d/e/1FAIpQLSflxksoyXW-NXSmAJ5JCAqgtspqDjWrhq1FckMPrqLcmW8daw/formResponse";
    const NAME_ENTRY_ID = "entry.1812546571";    // Replace with your Name entry ID
    const EMAIL_ENTRY_ID = "entry.2088518776";   // Replace with your Email entry ID
    const MESSAGE_ENTRY_ID = "entry.1115234934"; // Replace with your Message entry ID
    // ==========================================

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            // Prepare data for Google Forms format
            const formBody = new URLSearchParams();
            formBody.append(NAME_ENTRY_ID, formData.name);
            formBody.append(EMAIL_ENTRY_ID, formData.email);
            formBody.append(MESSAGE_ENTRY_ID, formData.message);

            // Send request to Google Forms (no-cors is required to bypass browser security blocks)
            await fetch(GOOGLE_FORM_ACTION_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formBody.toString(),
            });

            // With no-cors, we don't get a readable response back, so we assume success if no network error occurred
            setIsSubmitted(true);
            setFormData({ name: '', email: '', message: '' });

        } catch (err) {
            setError('Could not connect. Please check your internet connection.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="contact" className="py-24 md:py-32 bg-gray-50">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-gray-900">Get In Touch</h2>
                    <p className="text-gray-600 text-lg tracking-wide">Have a project in mind? Let's build something beautiful together.</p>
                </motion.div>

                {isSubmitted ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center p-16 bg-green-50 rounded-xl border border-green-200 text-center"
                    >
                        <CheckCircle size={56} className="text-green-600 mb-6" />
                        <h3 className="text-2xl font-serif font-bold text-green-900 mb-3">Message Sent!</h3>
                        <p className="text-green-700 mb-8">Thank you for reaching out. I'll get back to you shortly.</p>
                        <button
                            onClick={() => setIsSubmitted(false)}
                            className="text-sm text-green-700 underline hover:text-green-900 tracking-widest uppercase font-semibold transition-colors"
                        >
                            Send another message
                        </button>
                    </motion.div>
                ) : (
                    <motion.form
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ amount: 0.2 }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.2 }
                            }
                        }}
                        className="space-y-12"
                        onSubmit={handleSubmit}
                    >
                        {error && (
                            <div className="bg-red-50 text-red-700 p-4 rounded-md border border-red-200 text-sm font-medium text-center">
                                {error}
                            </div>
                        )}
                        <motion.div 
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                            }}
                            className="grid md:grid-cols-2 gap-12"
                        >
                            <div className="relative">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder=" "
                                    className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 text-gray-900 focus:border-gray-900 focus:outline-none transition-colors"
                                    required
                                />
                                <label className="absolute left-0 -top-5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-sm peer-focus:text-gray-900 font-medium">
                                    Name
                                </label>
                            </div>
                            <div className="relative">
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder=" "
                                    className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 text-gray-900 focus:border-gray-900 focus:outline-none transition-colors"
                                    required
                                />
                                <label className="absolute left-0 -top-5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-sm peer-focus:text-gray-900 font-medium">
                                    Email
                                </label>
                            </div>
                        </motion.div>

                        <motion.div 
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                            }}
                            className="relative"
                        >
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                placeholder=" "
                                className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 text-gray-900 focus:border-gray-900 focus:outline-none resize-none transition-colors"
                                required
                            ></textarea>
                            <label className="absolute left-0 -top-5 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-sm peer-focus:text-gray-900 font-medium">
                                Message
                            </label>
                        </motion.div>

                        <motion.div 
                            variants={{
                                hidden: { opacity: 0, scale: 0.95 },
                                visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
                            }}
                            className="text-center pt-8"
                        >
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="inline-flex items-center justify-center gap-3 bg-gray-900 text-white px-12 py-4 w-full md:w-auto text-xs tracking-[0.2em] hover:bg-gray-700 transition-colors duration-300 uppercase font-semibold disabled:opacity-70"
                            >
                                {isLoading ? (
                                    <>Sending... <Loader2 size={16} className="animate-spin" /></>
                                ) : (
                                    <>Send Message <Send size={16} /></>
                                )}
                            </button>
                        </motion.div>
                    </motion.form>
                )}
            </div>
        </section>
    );
};

export default Contact;
