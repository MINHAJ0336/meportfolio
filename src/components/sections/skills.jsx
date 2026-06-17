import { FaReact } from 'react-icons/fa';
import SectionTitle from '../Common/sectionTitle';
import SkillBar from '../Common/skillBar';
import { motion } from 'framer-motion';

const Skills = () => {
  const frontendSkills = [
    { name: 'HTML5', level: 85 },
    { name: 'CSS3', level: 80 },
    { name: 'JavaScript', level: 70 },
    { name: 'React', level: 65 },
    { name: 'Tailwind CSS', level: 75 },
    { name: 'Bootstrap', level: 80 },
  ];

  const backendSkills = [
    { name: 'PHP', level: 70 },
    { name: 'Laravel', level: 55 },
    { name: 'jQuery', level: 50 },
    { name: 'Git/GitHub', level: 75 },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">

        {/* Title Animation */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle title="Technical Skills" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 mt-10">

          {/* Frontend */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <FaReact className="text-cyan-500 animate-spin-slow" />
              Frontend Development
            </h3>

            <div className="space-y-4">
              {frontendSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <SkillBar name={skill.name} level={skill.level} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Backend */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <FaReact className="text-indigo-500 animate-pulse" />
              Backend & Tools
            </h3>

            <div className="space-y-4">
              {backendSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <SkillBar name={skill.name} level={skill.level} />
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Skills;