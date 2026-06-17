// import React from 'react';
import { FaUniversity, FaBriefcase } from 'react-icons/fa';
import { educationData, experienceData } from '../../data/portolioData';
import SectionTitle from '../Common/sectionTitle';

const Resume = () => {
  return (
    <section id="resume" className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle title="Resume" />
        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <FaUniversity className="text-blue-500" /> Education
            </h3>
            <div className="border-l-4 border-blue-500 pl-4 space-y-6">
              {educationData.map((edu, idx) => (
                <div key={idx}>
                  <h4 className="font-bold text-slate-800">{edu.degree}</h4>
                  <p className="text-slate-500 text-sm">{edu.institution} — {edu.period}</p>
                  <p className="text-slate-600 mt-1">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Experience */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <FaBriefcase className="text-blue-500" /> Experience
            </h3>
            <div className="border-l-4 border-blue-500 pl-4 space-y-6">
              {experienceData.map((exp, idx) => (
                <div key={idx}>
                  <h4 className="font-bold text-slate-800">{exp.title}</h4>
                  <p className="text-slate-500 text-sm">{exp.company} — {exp.period}</p>
                  <p className="text-slate-600 mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;