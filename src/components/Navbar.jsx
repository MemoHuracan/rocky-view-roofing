import { Phone } from 'lucide-react';

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="text-2xl font-bold text-red-500">
            Rocky View Roofing
          </div>
          
          {/* Links - escondidos en mobile */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-red-400 transition">
              Home
            </a>
            <a href="#services" className="hover:text-red-400 transition">
              Services
            </a>
            <a href="#contact" className="hover:text-red-400 transition">
              Contact
            </a>
          </div>
          
          {/* Botón de teléfono */}
          <a 
            href="tel:4035550123" 
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition flex items-center gap-2"
          >
            <Phone size={18} />
            <span className="hidden sm:inline">(403) 555-0123</span>
          </a>
          
        </div>
      </div>
    </nav>
  );
}

export default Navbar;