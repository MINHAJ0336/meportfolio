// import React from 'react';
import { certificatesData } from '../../data/portolioData';
import SectionTitle from '../Common/sectionTitle';

const Certificates = () => {
  return (
    <section id="awards" className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle title="Certificates & Awards" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificatesData.map((cert, idx) => (
            <div key={idx} className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className={`absolute inset-0 bg-gradient-to-r ${cert.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-2xl flex items-center justify-center text-white text-2xl mb-4 shadow-lg`}>
                <cert.icon />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">{cert.title}</h3>
              <p className="text-slate-500 text-sm">Issued: {cert.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;