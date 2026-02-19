import { Radio, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Send, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const quickLinks = [
  { name: 'Inicio', href: '#hero' },
  { name: 'Noticias', href: '#news' },
  { name: 'Radio en Vivo', href: '#radio' },
  { name: 'TV en Vivo', href: '#video' },
  { name: 'Programación', href: '#programs' },
  { name: 'Contacto', href: '#contact' },
];

const programs = [
  { name: 'Noticiero Matutino', time: '06:00 - 09:00' },
  { name: 'Deportes al Día', time: '09:00 - 11:00' },
  { name: 'Música y Entretenimiento', time: '11:00 - 14:00' },
  { name: 'Noticiero de la Tarde', time: '14:00 - 16:00' },
  { name: 'Programación Nocturna', time: '18:00 - 22:00' },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative bg-[#0a0a12] border-t border-white/5">
      {/* Main Footer Content */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                <Radio className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-tight">RADIO</span>
                <span className="text-red-500 font-bold text-sm leading-tight">NOTICIAS</span>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Tu fuente confiable de información las 24 horas del día. 
              Noticias, radio y televisión en vivo para mantenerte siempre informado.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>Av. Principal 123, Ciudad</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-red-500" />
                <span>+1 234 567 890</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-red-500" />
                <span>contacto@radionoticias.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <div className="w-1 h-4 bg-red-600 rounded-full" />
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block transform"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Program Schedule */}
          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <div className="w-1 h-4 bg-red-600 rounded-full" />
              Programación
            </h3>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.name} className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">{program.name}</span>
                  <span className="text-gray-600 text-xs">{program.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <div className="w-1 h-4 bg-red-600 rounded-full" />
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Suscríbete para recibir las noticias más importantes directamente en tu correo.
            </p>
            
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Tu correo electrónico"
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-red-500"
              />
              <Button className="bg-red-600 hover:bg-red-700 px-3">
                <Send className="w-4 h-4" />
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <p className="text-gray-500 text-sm mb-3">Síguenos en:</p>
              <div className="flex gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-10 h-10 bg-white/5 hover:bg-red-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                      aria-label={social.name}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2026 Radio Noticias. Todos los derechos reservados.
            </p>
            
            <div className="flex items-center gap-6">
              <button className="text-gray-500 hover:text-white text-sm transition-colors">
                Política de Privacidad
              </button>
              <button className="text-gray-500 hover:text-white text-sm transition-colors">
                Términos de Uso
              </button>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center text-white transition-colors"
                aria-label="Volver arriba"
              >
                <ChevronUp className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
