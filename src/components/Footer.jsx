import { Phone, Mail, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Columna 1: Brand */}
          <div>
            <h3 className="text-2xl font-bold text-red-500 mb-4">
              Rocky View Roofing
            </h3>
            <p className="text-gray-400">
              Serving Southern Alberta since 1998
            </p>
          </div>
          
          {/* Columna 2: Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <p className="flex items-center gap-2">
                <Phone size={16} /> (000) 000-0123
              </p>
              <p className="flex items-center gap-2">
                <Mail size={16} /> info@rockyviewroofing.ca
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={16} /> Strathmore, AB
              </p>
            </div>
          </div>
          
          {/* Columna 3: Hours */}
          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <p className="text-gray-400">
              Mon-Fri: 8AM - 6PM<br />
              Sat: 9AM - 4PM<br />
              Sun: Closed
            </p>
          </div>
          
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Rocky View Roofing. All rights reserved.</p>
        </div>
        
      </div>
    </footer>
  );
}

export default Footer;