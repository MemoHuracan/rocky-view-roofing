import { ArrowRight } from 'lucide-react';

function Services() {
  const services = [
    {
      title: "Residential Roofing",
      description: "New installations & replacements for homes",
      icon: "🏠"
    },
    {
      title: "Commercial Roofing",
      description: "Flat & sloped roofs for businesses",
      icon: "🏢"
    },
    {
      title: "Roof Repairs",
      description: "Emergency repairs & maintenance",
      icon: "🔧"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4"> <section id="services" className="py-20 bg-gray-50"></section>
        
        <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
          Our Services
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>
              <a 
                href="#services" 
                className="text-red-600 font-semibold hover:text-red-700 flex items-center gap-2"
              >
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}

export default Services;