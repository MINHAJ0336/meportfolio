// import React from 'react';
import { FaCalendarAlt, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '../../data/portolioData';
import SectionTitle from '../Common/sectionTitle';
import image3 from '../../../public/images/image2.jpeg';

const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle title="About Me" />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-30"></div>
            <img 
              src={image3} 
              alt="About" 
              className="relative rounded-2xl shadow-2xl w-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Frontend Developer & Web Engineer</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              {personalInfo.bio}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-slate-700">
                <FaCalendarAlt className="text-blue-500" /> 
                <span>Born: 21 Aug 2001</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <FaPhoneAlt className="text-blue-500" /> 
                <span>{personalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <FaEnvelope className="text-blue-500" /> 
                <span className="truncate">{personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <FaMapMarkerAlt className="text-blue-500" /> 
                <span>{personalInfo.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;