import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section
            id="inicio"
            className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">¡Bienvenido a Solazo!</h1>
                <p className="text-lg text-gray-600 mb-8">Descubre el mundo de los sorteos con nosotros</p>
            </div>
        </section>
    );
};

export default Hero;
