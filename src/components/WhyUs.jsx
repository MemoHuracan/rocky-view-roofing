import { CheckCircle } from 'lucide-react';

function WhyUs() {
  const reasons = [
    "Licensed & Insured",
    "Free Estimates",
    "Quality Materials",
    "10-Year Warranty"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        
        <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
          Why Choose Rocky View Roofing?
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="flex items-center gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={32} />
              <span className="text-lg font-semibold text-slate-800">
                {reason}
              </span>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}

export default WhyUs;