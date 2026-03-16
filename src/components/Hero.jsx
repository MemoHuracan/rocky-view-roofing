import { ArrowRight } from 'lucide-react';

function Hero() {
  return (
    <section id="home" className="relative h-[600px] flex items-center justify-center text-white">
      
      {/* Overlay oscuro sobre la imagen */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/70 z-10">
      </div>
      
      {/* Imagen de fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1654848232800-20fbc9cdbc10?q=80&w=2664&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"
        }}
      >
      </div>
      
      {/* Contenido encima */}
      <div className="relative z-20 text-center max-w-4xl px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Quality Roofing Services Across Southern Alberta
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          25+ Years Protecting Homes in Rocky View County
        </p>
        <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105 flex items-center gap-2 mx-auto">
          Get Free Estimate 
          <ArrowRight size={20} />
        </button>
      </div>
      
    </section>
  );
}

export default Hero;