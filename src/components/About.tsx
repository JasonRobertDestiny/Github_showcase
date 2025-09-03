import { motion } from 'framer-motion';

export function About() {
  const timeline = [
    {
      year: '2024',
      title: 'Full-Stack Developer',
      description: 'Focused on Web3 and AI technologies, building innovative solutions',
    },
    {
      year: '2023',
      title: 'MeetSpot Launch',
      description: 'Successfully launched MeetSpot with 338+ stars on GitHub',
    },
    {
      year: '2022',
      title: 'AI/ML Exploration',
      description: 'Deep dive into artificial intelligence and machine learning',
    },
    {
      year: '2021',
      title: 'Web3 Journey',
      description: 'Started exploring blockchain and decentralized applications',
    },
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            My journey as a developer and passion for creating impactful technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4">My Story</h3>
            <p className="text-gray-300 mb-4">
              I'm a Full-Stack Developer based in Los Angeles with a passion for creating innovative web applications. 
              My journey began with a curiosity for how things work on the internet, which led me to explore various 
              technologies and programming paradigms.
            </p>
            <p className="text-gray-300 mb-4">
              Over the years, I've developed expertise in modern web technologies, with a special interest in Web3 and AI. 
              I believe in the power of technology to solve real-world problems and create positive change.
            </p>
            <p className="text-gray-300">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
              or sharing my knowledge with the developer community.
            </p>
          </motion.div>

          <motion.div
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6">Journey Timeline</h3>
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-github-blue rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">{item.year}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}