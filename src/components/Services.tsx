import React from 'react';
import { motion } from 'motion/react';
import { PenTool, Video, PlayCircle, Palette } from 'lucide-react';

const services = [
  {
    title: 'Graphic Design',
    description: 'Crafting striking visual assets and marketing materials that capture attention and communicate your brand\'s core message.',
    icon: <PenTool size={32} className="text-zinc-300" />,
  },
  {
    title: 'Video Editing',
    description: 'Delivering cinematic narratives and high-impact promotional content through precise cutting and color-grading in Premiere Pro.',
    icon: <Video size={32} className="text-zinc-300" />,
  },
  {
    title: 'Motion Graphics',
    description: 'Bringing concepts to life in After Effects with dynamic animations and visual effects that elevate the digital experience.',
    icon: <PlayCircle size={32} className="text-zinc-300" />,
  },
  {
    title: 'Branding & Identity',
    description: 'Developing cohesive, memorable visual identities that establish a strong market presence and resonate with target audiences.',
    icon: <Palette size={32} className="text-zinc-300" />,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-12 bg-primary relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, scale: 1.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl font-bold mb-6 text-gray-900"
          >
            My <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, scale: 1.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            I offer a comprehensive suite of design and development services tailored to elevate your digital presence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.15 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass p-8 rounded-2xl hover:bg-white/80 transition-all duration-300 group border border-white/40 hover:border-white/80"
            >
              <div className="mb-6 p-4 rounded-xl bg-white/50 inline-block group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
