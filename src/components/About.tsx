import React from 'react';
import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, scale: 1.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
              A blend of <span className="text-gradient">graphic design</span> and <span className="text-gradient">video editing</span>.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              With 3 years of experience, I bridge the gap between static aesthetics and dynamic storytelling. I don't just design graphics; I craft cohesive visual identities and high-quality videos that drive engagement and elevate brand perception.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              My approach is rooted in striking visuals, seamless editing, and precise execution. Whether it's a complete branding package or a cinematic promotional video, I deliver premium content that leaves a lasting impact.
            </p>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-bold text-gray-900 mb-2">3</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-gray-900 mb-2">120+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Clients Partnered</p>
              </div>
            </div>
          </motion.div>

          {/* Visual / Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent z-10" />
              <img
                src="https://picsum.photos/seed/designer/800/1000"
                alt="Rajveer - Designer & Developer"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8 z-20 liquid-glass p-6 rounded-xl">
                <p className="text-gray-900 font-medium text-lg">"Design is not just what it looks like and feels like. Design is how it works."</p>
                <p className="text-gray-600 text-sm mt-2">— Steve Jobs</p>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-cyan-400/20 liquid-blob -z-10" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-purple-400/20 liquid-blob -z-10" style={{ animationDelay: '-2s' }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
