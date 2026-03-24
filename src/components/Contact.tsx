import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log(formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, scale: 1.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
              Let's Work <span className="text-gradient">Together</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-12 max-w-md">
              Interested in collaborating or have a project in mind? Feel free to reach out. I'm currently available for freelance opportunities.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center text-gray-700 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-gray-900 font-semibold mb-1">Email</h4>
                  <a href="mailto:itsrajveer86@gmail.com" className="text-gray-600 hover:text-gray-900 transition-colors">
                    itsrajveer86@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center text-gray-700 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-gray-900 font-semibold mb-1">Phone</h4>
                  <a href="tel:+918305253992" className="text-gray-600 hover:text-gray-900 transition-colors">
                    +91 8305253992
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center text-gray-700 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-gray-900 font-semibold mb-1">Location</h4>
                  <p className="text-gray-600">
                    India<br />
                    Available Worldwide
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 1.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass p-8 md:p-10 rounded-3xl border border-white/60 relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 liquid-blob -z-10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 liquid-blob -z-10" style={{ animationDelay: '-3s' }} />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full liquid-input rounded-xl px-4 py-3 text-gray-900 focus:outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full liquid-input rounded-xl px-4 py-3 text-gray-900 focus:outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full liquid-input rounded-xl px-4 py-3 text-gray-900 focus:outline-none transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl liquid-button text-gray-900 font-bold flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
