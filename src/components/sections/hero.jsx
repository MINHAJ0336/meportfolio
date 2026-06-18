// import React from 'react';

import image3 from '../../../public/images/image3.png';
const Hero = ({ scrollToSection }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* Use online image for now, replace with your local later */}
        <img 
          src={image3}
          alt="Cover" 
  className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 via-blue-900/50 to-slate-900/80"></div>
      </div>
      
      {/* Rest of your JSX remains exactly the same */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="container mx-auto px-10 text-center relative z-10">
        <div className="animate-fade-in-up">
          {/* <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-white/30 shadow-2xl overflow-hidden">
            <img 
              src="/IMG_1455.JPG" 
              alt="Minhaj Ahmed Khan" 
              className="w-full h-full object-cover"
            /> 
          </div> */}
          
          <h1 className="text-5xl  md:text-7xl font-bold text-white mb-2 tracking-tight">
            MINHAJ AHMED KHAN 
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-6">
            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold animate-gradient">Designer & Developer</span>
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button 
              onClick={() => scrollToSection('contact')} 
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-bounce-slow"
            >
              Hire Me
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-slate-900 transition-all duration-300 hover:scale-105"
            >
              View Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;