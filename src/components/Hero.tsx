import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-github-blue/10 via-purple-500/10 to-github-blue/10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-8"
          >
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-github-blue to-purple-500 p-1">
              <div className="w-full h-full rounded-full bg-github-dark flex items-center justify-center">
                <span className="text-4xl font-bold gradient-text">JR</span>
              </div>
            </div>
          </motion.div>

          {/* Name and Title */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            <span className="gradient-text">Hi, I'm Jason</span>
          </motion.h1>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl md:text-3xl text-gray-300 mb-6"
          >
            Full-Stack Developer | Web3 & AI Enthusiast
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-8"
          >
            I build innovative web applications with modern technologies. 
            Passionate about creating impactful solutions and exploring the intersection of Web3 and AI.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex justify-center space-x-8 mb-12"
          >
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">37+</div>
              <div className="text-gray-400">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">338</div>
              <div className="text-gray-400">GitHub Stars</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">25</div>
              <div className="text-gray-400">Followers</div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <a
              href="#projects"
              className="btn-primary flex items-center justify-center gap-2"
            >
              View My Work
            </a>
            <a
              href="https://jasonrobert.me"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center justify-center gap-2"
            >
              Visit My Blog
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}