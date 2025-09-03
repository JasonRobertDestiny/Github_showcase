import { motion } from 'framer-motion';
import { EnvelopeIcon, GlobeAltIcon, CodeBracketIcon, MapPinIcon } from '@heroicons/react/24/outline';

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Let's connect and discuss opportunities, collaborations, or just say hello!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-github-dark-secondary rounded-lg flex items-center justify-center">
                  <MapPinIcon className="w-6 h-6 text-github-blue" />
                </div>
                <div>
                  <p className="font-medium text-white">Location</p>
                  <p className="text-gray-400">Los Angeles, CA</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-github-dark-secondary rounded-lg flex items-center justify-center">
                  <EnvelopeIcon className="w-6 h-6 text-github-blue" />
                </div>
                <div>
                  <p className="font-medium text-white">Email</p>
                  <p className="text-gray-400">Available upon request</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-github-dark-secondary rounded-lg flex items-center justify-center">
                  <GlobeAltIcon className="w-6 h-6 text-github-blue" />
                </div>
                <div>
                  <p className="font-medium text-white">Website</p>
                  <a 
                    href="https://jasonrobert.me" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-github-blue hover:text-blue-400 transition-colors"
                  >
                    jasonrobert.me
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-github-dark-secondary rounded-lg flex items-center justify-center">
                  <CodeBracketIcon className="w-6 h-6 text-github-blue" />
                </div>
                <div>
                  <p className="font-medium text-white">GitHub</p>
                  <a 
                    href="https://github.com/JasonRobertDestiny" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-github-blue hover:text-blue-400 transition-colors"
                  >
                    @JasonRobertDestiny
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-bold text-white mb-4">Interests</h4>
              <div className="flex flex-wrap gap-2">
                {['Web3', 'AI/ML', 'React', 'TypeScript', 'Python', 'Blockchain', 'Open Source', 'Startups'].map((interest) => (
                  <span key={interest} className="skill-badge">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 bg-github-dark-secondary border border-github-dark-border rounded-lg focus:outline-none focus:border-github-blue transition-colors text-white"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 bg-github-dark-secondary border border-github-dark-border rounded-lg focus:outline-none focus:border-github-blue transition-colors text-white"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-2 bg-github-dark-secondary border border-github-dark-border rounded-lg focus:outline-none focus:border-github-blue transition-colors text-white"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-2 bg-github-dark-secondary border border-github-dark-border rounded-lg focus:outline-none focus:border-github-blue transition-colors text-white resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
              >
                Send Message
              </button>
            </form>

            <div className="mt-6 p-4 bg-github-dark-secondary rounded-lg border border-github-dark-border">
              <p className="text-sm text-gray-400">
                <strong>Note:</strong> This is a demo contact form. For actual inquiries, 
                please reach out through my <a href="https://jasonrobert.me" target="_blank" rel="noopener noreferrer" className="text-github-blue hover:text-blue-400">blog</a> or GitHub.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}