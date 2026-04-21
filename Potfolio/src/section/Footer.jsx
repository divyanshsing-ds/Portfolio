const Footer = () => {
    return (
        <footer className="c-space pt-20 pb-10 border-t border-white/5 bg-black/50 backdrop-blur-md">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex flex-col gap-2 items-center md:items-start">
                    <span className="text-white font-bold text-2xl tracking-tighter">
                        Divyansh<span className="text-primary italic">.code</span>
                    </span>
                    <p className="text-white/30 text-sm max-w-xs text-center md:text-left">
                        Architecting digital experiences with precision and passion.
                    </p>
                </div>

                <div className="flex flex-col items-center md:items-end gap-6 text-center md:text-right">
                    <div className="flex gap-4">
                        {[
                            { icon: '/assets/github.svg', href: 'https://github.com/divyanshsing-ds', isImg: true },
                            { icon: '💼', href: 'https://linkedin.com/in/divyansh-singh-35ab3b25a' },
                            { icon: '✉️', href: 'mailto:divyanshsingh.tbsm@gmail.com' }
                        ].map((social, idx) => (
                            <a
                                key={idx}
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-primary/10 hover:border-primary/30 hover:scale-110 transition-all duration-300"
                            >
                                {social.isImg ? (
                                    <img src={social.icon} alt="social" className="w-5 h-5 object-contain opacity-60 group-hover:opacity-100" />
                                ) : (
                                    <span className="text-xl opacity-60 group-hover:opacity-100">{social.icon}</span>
                                )}
                            </a>
                        ))}
                    </div>

                    <p className="text-white/20 text-xs font-medium uppercase tracking-widest">
                        © {new Date().getFullYear()} Divyansh Singh. Engineered for excellence.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
