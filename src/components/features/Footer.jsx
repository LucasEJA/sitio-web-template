import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { LOGO_TEXT, NAV_LINKS } from '../../constants/navigation';
import { SOCIAL_LINKS, CONTACT_INFO } from '../../constants/footer';
import SocialButton from '../ui/SocialButton';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const iconMap = {
        Facebook,
        Twitter,
        Instagram,
        Linkedin,
        Mail,
        Phone,
        MapPin
    };

    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-white text-2xl font-bold mb-4">{LOGO_TEXT}</h3>
                        <p className="text-gray-400 mb-4">
                            Creando experiencias digitales excepcionales que transforman
                            negocios y conectan personas.
                        </p>
                        <div className="flex space-x-4">
                            {SOCIAL_LINKS.map((social) => (
                                <SocialButton
                                    key={social.label}
                                    icon={iconMap[social.icon]}
                                    href={social.href}
                                    label={social.label}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Contacto</h4>
                        <ul className="space-y-3">
                            {CONTACT_INFO.map((item, index) => {
                                const Icon = iconMap[item.icon];
                                return (
                                    <li key={index} className="flex items-center space-x-3">
                                        <Icon className="w-5 h-5 text-blue-400 flex-shrink-0" />
                                        <span className="text-gray-400">{item.text}</span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-gray-400 text-sm text-center md:text-left">
                            {currentYear} {LOGO_TEXT}. Todos los derechos reservados.
                        </p>
                        <div className="flex space-x-6 text-sm">
                            <a
                                href="#"
                                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                            >
                                Política de Privacidad
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                            >
                                Términos de Servicio
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
