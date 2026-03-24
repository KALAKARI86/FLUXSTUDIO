import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const categories = ['All', 'Logo', 'Thumbnail', 'Gaming', 'Print Ready', 'Video Editing', 'Motion Graphics'];

const projects = [
  {
    id: 7,
    title: 'Minimal Logo Collection: Iconography & Character Study',
    category: 'Logo',
    image: 'https://i.postimg.cc/bvfhP8NH/CLEAN-LOGO-WORK.jpg',
    description: 'A comprehensive study in high-contrast mascot design and functional typography. This collection features a series of compact, "minimalist-structure" logos designed to function at any scale, from app icons to full-print displays. The focus is on defined silhouettes and single-concept imagery.',
    tech: ['Iconographic Simplicity', 'Vector Precision', 'Typography & Brand', 'Defined Color Palettes'],
  },
  {
    id: 8,
    title: 'Brand Identity & Diversified Identity Design',
    category: 'Logo',
    image: 'https://i.postimg.cc/x8vjrCLH/logo.jpg',
    description: 'A presentation of nine unique brand identities, showcasing versatility across various industries. This collection demonstrates the strategic use of color psychology, custom typography, and balanced composition to create strong, memorable logos. Each design is crafted to be clean, professional, and scalable.',
    tech: ['Color Psychology', 'Custom Typography', 'Balanced Composition', 'Scalable Design'],
  },
  {
    id: 1,
    title: 'The "Wild Mind" Sticker Series',
    category: 'Logo',
    image: 'https://i.postimg.cc/B6kf3k37/LOGO-WORK-203.jpg',
    description: 'This series explores the intersection of graffiti culture and modern iconography. From the geometric precision of "Radical Feline" to the organic chaos of "Urban Riot," each sticker is crafted to stand alone as a brand mark or work together as a collage.',
    tech: ['Custom Lettering', 'Character Design', 'Versatility'],
  },
  {
    id: 9,
    title: 'Strategic YouTube Thumbnail Design',
    category: 'Thumbnail',
    image: 'https://i.postimg.cc/fTxpGbRF/Screenshot-2026-03-22-210234.png',
    link: 'https://kalakaribfdvxbg.my.canva.site/daher7eeh3m',
    description: 'A specialized collection of high-performance thumbnails targeting the finance, AI, and creator economy niches to drive maximum clicks.',
    tech: ['Niche Authority', 'Visual Hooks', 'Clean UI Mockups'],
  },
  {
    id: 2,
    title: 'High-Conversion YouTube Thumbnail Design',
    category: 'Thumbnail',
    image: 'https://i.postimg.cc/CdqmFRFY/image.jpg',
    description: 'A strategic collection of custom YouTube thumbnails engineered to maximize Click-Through Rate (CTR) and audience retention. This project demonstrates a deep understanding of visual hierarchy, emotional triggers, and algorithmic performance across different content niches.',
    tech: ['Visual Hierarchy', 'Emotional Triggers', 'CTR Optimization', '3D UI Icons'],
  },
  {
    id: 6,
    title: 'High-Impact Gaming Thumbnails',
    category: 'Gaming',
    image: 'https://i.postimg.cc/JzLRDZCL/Screenshot-2026-03-24-203229.png',
    link: 'https://kalakaribfdvxbg.my.canva.site/gaming-thumbnail',
    description: 'Professional, high-contrast thumbnails designed for competitive gaming and esports. Focused on character compositing, vibrant lighting effects, and bold typography to maximize CTR.',
    tech: ['Photoshop', 'CTR Optimization', 'Digital Compositing'],
  },
  {
    id: 3,
    title: 'Jewelry Editorial Catalog',
    category: 'Print Ready',
    image: 'https://i.postimg.cc/XYq6y81w/Folleto-triptico-Publicidad-Marca-Branding.png',
    link: 'https://kalakaribfdvxbg.my.canva.site/print-ready',
    description: 'A sophisticated, print-ready trifold brochure designed for a high-end jewelry brand. Focused on elegant typography, minimalist layout, and premium product presentation.',
    tech: ['InDesign', 'Print Production', 'Branding'],
  },
  {
    id: 4,
    title: 'Explainer & Ad Video Editing',
    category: 'Video Editing',
    image: 'https://i.postimg.cc/YC6Sqk0q/Screenshot-2026-03-24-221346.png',
    link: 'https://drive.google.com/file/d/1T3vAHDGzTZyYSub2ANcpgeSKfiZUhQvc/view?usp=sharing',
    description: 'High-retention editing for professional explainers and commercial ads.',
    tech: ['Premiere Pro', 'After Effects'],
  },
  {
    id: 5,
    title: 'Custom Motion Graphics & Animation',
    category: 'Motion Graphics',
    image: 'https://i.postimg.cc/268NYNL1/Screenshot-2026-03-24-220506.png',
    link: 'https://drive.google.com/drive/folders/1V-5E1zeGT7k3ru1TXTJwuaXUORxvfP-y?usp=sharing',
    description: 'A showcase of dynamic motion design, kinetic typography, and visual effects built to elevate brand storytelling and digital content.',
    tech: ['After Effects', 'Premiere Pro', 'Visual Effects'],
  },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 bg-primary relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.h2
              initial={{ opacity: 0, scale: 1.15 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-5xl font-bold mb-6 text-gray-900"
            >
              Selected <span className="text-gradient">Works</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, scale: 1.15 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-gray-600 text-lg max-w-xl"
            >
              A showcase of my recent projects, demonstrating my expertise in design and development.
            </motion.p>
          </div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 1.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-white/80 border border-white text-gray-900 shadow-sm'
                    : 'liquid-button text-gray-600 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 1, 
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1] 
                }}
                className="group relative rounded-2xl overflow-hidden liquid-glass border border-white/40 hover:border-white/80 shadow-sm hover:shadow-md transition-all duration-500"
              >
                {/* Image Container */}
                <a href={project.link || project.image} target="_blank" rel="noopener noreferrer" className="block relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  {project.video ? (
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      style={{ width: '100%', borderRadius: '8px', objectFit: 'cover', aspectRatio: '16/9' }}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex flex-col justify-end p-6">
                    <div className="flex gap-3 mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-white/50 text-gray-900 flex items-center justify-center hover:bg-white transition-all shadow-sm">
                        <ExternalLink size={18} />
                      </div>
                    </div>
                  </div>
                </a>

                {/* Content */}
                <div className="p-6 relative z-30">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-900 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs px-3 py-1 rounded-full bg-white/50 text-gray-700 border border-white/60">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
