import { motion } from 'framer-motion';
import { CodeBracketIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-github-dark-secondary border-t border-github-dark-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-github-blue to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">JR</span>
              </div>
              <span className="text-xl font-bold gradient-text">JasonRobert</span>
            </div>
            <p className="text-gray-400 mb-4">
              Full-Stack Developer passionate about Web3, AI, and creating impactful technology solutions.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/JasonRobertDestiny"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-github-blue transition-colors"
                aria-label="GitHub"
              >
                <CodeBracketIcon className="w-6 h-6" />
              </a>
              <a
                href="https://jasonrobert.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-github-blue transition-colors"
                aria-label="Website"
              >
                <GlobeAltIcon className="w-6 h-6" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'Projects', href: '#projects' },
                { name: 'Skills', href: '#skills' },
                { name: 'About', href: '#about' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-github-blue transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Featured Projects */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Featured Projects</h3>
            <ul className="space-y-2">
              {[
                { name: 'MeetSpot', href: 'https://github.com/JasonRobertDestiny/MeetSpot', stars: 338 },
                { name: 'ChladniVision', href: 'https://github.com/JasonRobertDestiny/ChladniVision', stars: 10 },
                { name: 'EkoMeet', href: 'https://github.com/JasonRobertDestiny/EkoMeet', stars: 10 },
              ].map((project) => (
                <li key={project.name}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-gray-400 hover:text-github-blue transition-colors group"
                  >
                    <span className="flex items-center gap-2">
                      <CodeBracketIcon className="w-4 h-4" />
                      {project.name}
                    </span>
                    <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      ⭐ {project.stars}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-github-dark-border mt-8 pt-8 text-center"
        >
          <p className="text-gray-400">
            Built with <span className="text-github-blue">❤️</span> using React, TypeScript, and Tailwind CSS. 
            <br />
            © {currentYear} JasonRobert. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            This portfolio is open source and available on{' '}
            <a
              href="https://github.com/JasonRobertDestiny"
              target="_blank"
              rel="noopener noreferrer"
              className="text-github-blue hover:text-blue-400"
            >
              GitHub
            </a>
            .
          </p>
        </motion.div>
      </div>
    </footer>
  );
}