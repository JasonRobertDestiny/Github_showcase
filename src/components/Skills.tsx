import { motion } from 'framer-motion';

export function Skills() {
  const skills = [
    { name: 'JavaScript', level: 95, color: '#f1e05a' },
    { name: 'TypeScript', level: 90, color: '#3178c6' },
    { name: 'Python', level: 85, color: '#3572A5' },
    { name: 'React', level: 92, color: '#61dafb' },
    { name: 'Node.js', level: 88, color: '#339933' },
    { name: 'Web3', level: 75, color: '#f16822' },
    { name: 'AI/ML', level: 70, color: '#ff6b6b' },
    { name: 'HTML/CSS', level: 93, color: '#e34c26' },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills & Technologies</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            My technical expertise and the tools I work with
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-github-dark-secondary p-6 rounded-xl border border-github-dark-border"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-white">{skill.name}</span>
                <span className="text-sm text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-github-dark rounded-full h-2">
                <motion.div
                  className="h-2 rounded-full"
                  style={{ backgroundColor: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 * index }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}