import { useState, useEffect } from 'react';
import profile from '../../../public/images/profile.jpg';
import {
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaUserTie,
  FaCode,
  FaBriefcase,
  FaMobileAlt,
  FaAward,
  FaEnvelope,
  FaTimes,
  FaBars
} from 'react-icons/fa';

const SideBar = ({ activeSection, scrollToSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close sidebar on resize (desktop)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (id) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'hero', label: 'Home', icon: FaGlobe },
    { id: 'about', label: 'About', icon: FaUserTie },
    { id: 'skills', label: 'Skills', icon: FaCode },
    { id: 'resume', label: 'Resume', icon: FaBriefcase },
    { id: 'projects', label: 'Projects', icon: FaMobileAlt },
    { id: 'awards', label: 'Awards', icon: FaAward },
    { id: 'contact', label: 'Contact', icon: FaEnvelope },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-slate-900 text-white p-3 rounded-xl shadow-lg hover:bg-slate-800 transition-all duration-300"
      >
        {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`fixed top-0 bottom-8 left-0 h-screen w-[280px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-40
        transition-transform duration-300 ease-in-out shadow-2xl overflow-y-auto
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">

          {/* Profile */}
          <div className="text-center py-1 px-4 border-b border-slate-700/50">
            <div className="relative w-28 h-22 mx-auto mb-4">
              <div className="absolute  inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse"></div>
              <div className="relative w-full h-full  rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
                <img
                  src={profile}
                  alt="Profile"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            <h2 className="text-white text-xl font-bold">
              MINHAJ AHMED KHAN
            </h2>
            <p className="text-slate-400 text-sm mt-1">Web Developer</p>

            <div className="flex justify-center items-center gap-2 mt-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
              <span className="text-green-400 text-xs">Available for work</span>
            </div>
          </div>

          {/* Navigation */}
          <ul className="flex-1 py-2 px-4 space-y-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-1 rounded-xl transition-all duration-200
                  ${activeSection === item.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                    }`}
                >
                  <item.icon
                    className={`text-xl ${activeSection === item.id ? 'text-white' : 'text-slate-400'}`}
                  />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Social */}
          <div className="p-4 border-t border-slate-700/50">
            <div className="flex justify-center gap-4">
              <a
                href="https://github.com/minhaj0336"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-700/50 p-3 rounded-full hover:bg-blue-500 transition-all hover:scale-110"
              >
                <FaGithub className="text-white text-lg" />
              </a>

              <a
                href="https://www.linkedin.com/in/minhaj-ahmed-khan-a6b662201/"
                className="bg-slate-700/50 p-3 rounded-full hover:bg-blue-500 transition-all hover:scale-110"
              >
                <FaLinkedin className="text-white text-lg" />
              </a>
            </div>

            <p className="text-slate-500 text-xs text-center mt-4">
              © 2026 Minhaj Ahmed Khan
            </p>
          </div>

        </div>
      </nav>
    </>
  );
};

export default SideBar;