import { Phone } from 'lucide-react';

function CTA() {
  return (
    <section id="contact" className="py-20 bg-red-600 text-white">
      <div className="max-w-4xl mx-auto text-center px-4">
        
        <h2 className="text-4xl font-bold mb-4">
          Ready to Protect Your Investment?
        </h2>
        <p className="text-xl mb-8">
          Get a free, no-obligation estimate today
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="tel:4035550123" 
            className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition flex items-center gap-2"
          >
            <Phone size={20} /> (000) 000-0123
          </a>
          <a 
            href="#contact" 
            className="bg-slate-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-slate-800 transition"
          >
            Schedule Inspection
          </a>
        </div>
        
      </div>
    </section>
  );S
}

export default CTA;