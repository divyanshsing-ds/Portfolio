import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success' | 'error' | null
    const successRef = useRef(null);
    const iconRef = useRef(null);

    const handleChange = ({ target: { name, value } }) => {
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    message: form.message
                })
            });

            if (response.ok) {
                setLoading(false);
                setForm({ name: '', email: '', message: '' });
                setStatus('success');
            } else {
                setLoading(false);
                setStatus('error');
            }
        } catch (error) {
            setLoading(false);
            console.error(error);
            setStatus('error');
        }
    };

    useGSAP(() => {
        if (status === 'success' && successRef.current) {
            gsap.fromTo(successRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.4, ease: 'power2.out' }
            );
            gsap.fromTo(iconRef.current,
                { scale: 0, rotation: -30 },
                { scale: 1, rotation: 0, duration: 0.6, delay: 0.2, ease: 'back.out(1.7)' }
            );
        }
    }, [status]);

    return (
        <section className="c-space my-32" id="contact">
            <div className="flex flex-col gap-4 mb-16">
                <p className="text-accent font-semibold tracking-widest uppercase text-sm">Get In Touch</p>
                <h2 className="head-text">Let's Connect</h2>
            </div>

            <div className="grid lg:grid-cols-5 grid-cols-1 gap-12">
                <div className="lg:col-span-2 flex flex-col gap-8">
                    <div className="glass-container p-10 flex flex-col gap-8 h-full">
                        <p className="text-2xl font-bold text-white tracking-tight">Contact Information</p>
                        <p className="text-white/50 leading-relaxed">
                            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                        </p>

                        <div className="flex flex-col gap-6 mt-4">
                            {[
                                { label: 'Email', value: 'divyanshsingh.tbsm@gmail.com', icon: '✉️', href: 'mailto:divyanshsingh.tbsm@gmail.com' },
                                { label: 'Phone', value: '+91 7024792548', icon: '📞', href: 'tel:+917024792548' },
                                { label: 'LinkedIn', value: 'divyansh-singh', icon: '💼', href: 'https://linkedin.com/in/divyansh-singh-35ab3b25a' },
                                { label: 'GitHub', value: 'divyanshsing-ds', icon: '💻', href: 'https://github.com/divyanshsing-ds' }
                            ].map((item, idx) => (
                                <a key={idx} href={item.href} target="_blank" rel="noreferrer" className="flex items-center gap-5 group">
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/5 group-hover:border-primary/30 group-hover:bg-primary/5 transition-all duration-300">
                                        <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-white/40 text-xs font-semibold uppercase tracking-widest">{item.label}</span>
                                        <span className="text-white font-medium group-hover:text-primary transition-colors">{item.value}</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3">
                    <div className="glass-container p-10 relative overflow-hidden h-full">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[120px] -z-10" />

                        <p className="text-2xl font-bold text-white tracking-tight mb-8">Send a Message</p>

                        {status === 'success' && (
                            <div ref={successRef} className="absolute inset-0 bg-black/90 backdrop-blur-md z-20 flex flex-col items-center justify-center p-12 text-center">
                                <div ref={iconRef} className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mb-6 border border-accent/30 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                                    <span className="text-5xl">🚀</span>
                                </div>
                                <h3 className="text-white text-3xl font-bold mb-3 tracking-tight">Transmission Successful</h3>
                                <p className="text-white/50 max-w-sm mb-8">Thank you for reaching out. I have received your message and will respond within 24 hours.</p>
                                <div className="w-48 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mb-8" />
                                <button
                                    onClick={() => setStatus(null)}
                                    className="btn py-3 px-8">
                                    Send Another Message
                                </button>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <div className="grid sm:grid-cols-2 grid-cols-1 gap-6">
                                <label className="flex flex-col gap-3">
                                    <span className="text-white/60 font-medium text-xs uppercase tracking-widest">Full Name</span>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        className="field-input"
                                        placeholder="Enter your name"
                                    />
                                </label>

                                <label className="flex flex-col gap-3">
                                    <span className="text-white/60 font-medium text-xs uppercase tracking-widest">Email Address</span>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        className="field-input"
                                        placeholder="Enter your email"
                                    />
                                </label>
                            </div>

                            <label className="flex flex-col gap-3">
                                <span className="text-white/60 font-medium text-xs uppercase tracking-widest">Your Message</span>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="field-input resize-none"
                                    placeholder="Tell me about your project or just say hi..."
                                />
                            </label>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn w-full mt-4"
                            >
                                {loading ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Transmitting...</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <span>Send Message</span>
                                        <span className="text-xl">🚀</span>
                                    </div>
                                )}
                            </button>

                            {status === 'error' && (
                                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-medium text-center animate-pulse">
                                    Oops! Transmission failed. Please try again.
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>

    );
};

export default Contact;
