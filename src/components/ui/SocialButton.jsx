const SocialButton = ({ icon, href, label }) => {
    const Icon = icon;

    return (
        <a
            href={href}
            aria-label={label}
            className="relative w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center overflow-hidden group cursor-pointer"
        >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out"></div>

            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 animate-liquid-wave"></div>
            </div>

            <Icon className="w-5 h-5 relative z-10 text-gray-300 group-hover:text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
        </a>
    );
};

export default SocialButton;
