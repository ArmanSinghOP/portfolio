import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Loader2 } from 'lucide-react';

const Contact = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', message: '', botcheck: false });
    const [validationErrors, setValidationErrors] = useState({});

    // ==========================================
    // WEB3FORMS CONFIGURATION
    // ==========================================
    // Provide your Web3Forms access key in your .env file
    const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";
    // ==========================================

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ 
            ...formData, 
            [name]: type === 'checkbox' ? checked : value 
        });
        
        // Clear error field when user types
        if (validationErrors[name]) {
            setValidationErrors({ ...validationErrors, [name]: '' });
        }
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.name.trim()) errors.name = 'Name is required';
        
        if (!formData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Please enter a valid email address';
        }
        
        if (!formData.message.trim()) {
            errors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            errors.message = 'Message must be at least 10 characters long';
        }
        
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        setIsLoading(true);
        setError('');

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    ...formData,
                }),
            });

            const result = await response.json();
            if (result.success) {
                setIsSubmitted(true);
                setFormData({ name: '', email: '', message: '', botcheck: false });
            } else {
                setError(result.message || 'Something went wrong. Please try again.');
            }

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

                        {/* Honeypot Spam Protection */}
                        <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} checked={formData.botcheck} onChange={handleChange} />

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
                                    className={`peer w-full border-b-2 bg-transparent py-3 text-gray-900 focus:outline-none transition-colors ${validationErrors.name ? 'border-red-500' : 'border-gray-300 focus:border-gray-900'}`}
                                />
                                <label className={`absolute left-0 -top-5 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-sm font-medium ${validationErrors.name ? 'text-red-500' : 'text-gray-500 peer-focus:text-gray-900'}`}>
                                    Name
                                </label>
                                {validationErrors.name && <span className="text-red-500 text-xs absolute -bottom-5 left-0 font-medium">{validationErrors.name}</span>}
                            </div>
                            <div className="relative">
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder=" "
                                    className={`peer w-full border-b-2 bg-transparent py-3 text-gray-900 focus:outline-none transition-colors ${validationErrors.email ? 'border-red-500' : 'border-gray-300 focus:border-gray-900'}`}
                                />
                                <label className={`absolute left-0 -top-5 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-sm font-medium ${validationErrors.email ? 'text-red-500' : 'text-gray-500 peer-focus:text-gray-900'}`}>
                                    Email
                                </label>
                                {validationErrors.email && <span className="text-red-500 text-xs absolute -bottom-5 left-0 font-medium">{validationErrors.email}</span>}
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
                                className={`peer w-full border-b-2 bg-transparent py-3 text-gray-900 focus:outline-none resize-none transition-colors ${validationErrors.message ? 'border-red-500' : 'border-gray-300 focus:border-gray-900'}`}
                            ></textarea>
                            <label className={`absolute left-0 -top-5 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-sm font-medium ${validationErrors.message ? 'text-red-500' : 'text-gray-500 peer-focus:text-gray-900'}`}>
                                Message
                            </label>
                            {validationErrors.message && <span className="text-red-500 text-xs absolute -bottom-5 left-0 font-medium">{validationErrors.message}</span>}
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
