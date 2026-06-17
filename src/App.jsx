import { useState, useEffect } from 'react';
import Sidebar from './components/layout/sideBar';
import Footer from './components/layout/footer';
import ScrollToTop from './components/layout/scrollToTop';
import Hero from './components/sections/hero';
import About from './components/sections/about';
import Skills from './components/sections/skills';
import Resume from './components/sections/resume';
import Projects from './components/sections/projects';
import Certificates from './components/sections/certificates';
import Contact from './components/sections/contact';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'resume', 'projects', 'awards', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white font-sans">
      <Sidebar activeSection={activeSection} scrollToSection={scrollToSection} />
      <main className="lg:ml-72">
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Skills />
        <Resume />
        <Projects />
        <Certificates />
        <Contact />
        <Footer />
      </main>
      <ScrollToTop />
    </div>
  );
}

export default App;