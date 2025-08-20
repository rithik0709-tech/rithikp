import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram } from 'lucide-react';
import Typewriter from 'typewriter-effect';
import { useState, FormEvent } from 'react';

const FORMSPREE_KEY = "91a73a56-1371-46f1-872e-c7e33548dbfd";

const socialLinks = [
  { icon: Github, label: 'Github', url: 'https://github.com/rithik0709' },
  { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/rithik-paventhan-306b52242' },
  { icon: Twitter, label: 'Twitter', url: 'https://x.com/Rithik58717471' },
  { icon: Instagram, label: 'Instagram', url: 'https://www.instagram.com/rithik_rog' }
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_KEY}`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSubmitStatus('success');
        e.currentTarget.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 md:mb-12"
        >
          <h2 className="text-lg md:text-xl text-gray-400 mb-4">Get in Touch</h2>
          <div className="text-5xl md:text-8xl font-bold mb-6 md:mb-8">
            <Typewriter
              options={{
                strings: ['CONTACT'],
                autoStart: true,
                loop: true,
                deleteSpeed: 150,
                delay: 100,
              }}
            />
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mb-8 md:mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-light mb-4 md:mb-6">
              LET'S CREATE
              <br />
              SOMETHING AMAZING
            </h2>
            <p className="text-lg md:text-xl text-gray-400">
              Have a project in mind? Let's collaborate and bring your vision to life.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800 p-4 md:p-6">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Contact Information</h3>
              <div className="space-y-4 md:space-y-6">
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Mail className="text-red-500 w-5 h-5" />
                  <span className="text-sm md:text-base">hello@example.com</span>
                </motion.div>
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Phone className="text-red-500 w-5 h-5" />
                  <span className="text-sm md:text-base">+1 234 567 890</span>
                </motion.div>
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <MapPin className="text-red-500 w-5 h-5" />
                  <span className="text-sm md:text-base">New York, USA</span>
                </motion.div>
              </div>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800 p-4 md:p-6">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Social Media</h3>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {socialLinks.map(({ icon: Icon, label, url }) => (
                  <motion.a
                    key={label}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 md:space-x-3 p-2 md:p-3 rounded-lg bg-gray-800/50 hover:bg-red-600/20 hover:text-red-500 transition-colors"
                  >
                    <Icon className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="text-sm md:text-base">{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800 p-4 md:p-6"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 md:px-4 md:py-3 text-sm md:text-base focus:outline-none focus:border-red-500 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 md:px-4 md:py-3 text-sm md:text-base focus:outline-none focus:border-red-500 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 md:px-4 md:py-3 text-sm md:text-base focus:outline-none focus:border-red-500 transition-colors"
                  placeholder="Your message..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 px-6 py-2 md:py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors disabled:opacity-50"
              >
                <span className="text-sm md:text-base">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
                <Send className="w-4 h-4 md:w-5 md:h-5" />
              </motion.button>
              
              {submitStatus === 'success' && (
                <p className="text-green-500 text-sm text-center">Message sent successfully!</p>
              )}
              {submitStatus === 'error' && (
                <p className="text-red-500 text-sm text-center">Failed to send message. Please try again.</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}