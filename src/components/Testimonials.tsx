import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "Rajveer completely transformed our product. The new design is not only stunning but has increased our user retention by 40%. A true professional who understands both design and business goals.",
    name: "Sarah Jenkins",
    role: "CEO, TechFlow"
  },
  {
    id: 2,
    content: "Our rebrand was crucial, and the new cohesive identity has already started attracting higher-tier clients. The strategic vision and vector precision are a game-changer.",
    name: "Mark Chen",
    role: "Founder, Apex Solutions"
  },
  {
    id: 3,
    content: "I needed a high-quality product demo video on an insanely tight deadline. Not only was the timeline met, but the motion graphics and final edits were simply outstanding.",
    name: "Aisha Patel",
    role: "Marketing Director, Innovatech"
  },
  {
    id: 4,
    content: "The visual system designed for our podcast cover and matching thumbnails is brilliant. It immediately differentiated our show in a crowded feed, and our CTR has increased significantly.",
    name: "Liam O'Neill",
    role: "Host, 'The Byte' Podcast"
  },
  {
    id: 5,
    content: "The video ad campaign edit was genius. We achieved a 5% click-through rate, which is double our previous average. Designed with a clear, direct focus on business results.",
    name: "David Kim",
    role: "Operations Lead, Urban Riot"
  },
  {
    id: 6,
    content: "We've partnered together for over a year across multiple video and print branding projects. The creative innovation is consistent, and the meticulous attention to detail is remarkable.",
    name: "Erica Fischer",
    role: "Head of Brand, Spark Innovations"
  },
  {
    id: 7,
    content: "The After Effects work for our complex product explainer video was flawless. Technical concepts were made simple and engaging. A powerful motion graphics expert.",
    name: "Julian Romero",
    role: "CTO, Kinetic Dynamics"
  },
  {
    id: 8,
    content: "The premium product photography and high-energy video ad editing completely transformed our e-commerce store. Customers are responding, and our product sales numbers are climbing.",
    name: "Maria Garcia",
    role: "E-com Manager, Sonic Boom Stores"
  },
  {
    id: 9,
    content: "The collaborative process was excellent. Our feedback was taken and refined into something far better than we initially imagined. A patient, highly talented professional.",
    name: "Oliver Thompson",
    role: "Creative Director, Chaos Theory"
  },
  {
    id: 10,
    content: "Our print editorial catalog needed a total overhaul. The resulting tri-fold brochure is luxurious and perfectly captures the sophistication of our jewelry line. Masterful eye for print.",
    name: "Kenji Tanaka",
    role: "Director, Petal & Plume Jewelry"
  },
  {
    id: 11,
    content: "The custom esports thumbnails and channel intros are insane. Our click-through rate has jumped, and the community loves the new high-octane look. Perfectly understands the gaming audience.",
    name: "Ben Carter",
    role: "Content Creator, Cerebral Shock"
  },
  {
    id: 12,
    content: "The pacing and narrative structure in our final explainer cut were impeccable. Complex interviews were distilled into a powerful, rhythmic story that keeps viewers engaged to the end.",
    name: "Rachel Green",
    role: "Content Lead, Phoenix Rise Media"
  }
];

export function Testimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth > 768 ? 424 : 320; // card width + gap
      const currentScroll = scrollContainerRef.current.scrollLeft;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-primary relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-40 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-purple-200 blur-[100px] rounded-full mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight"
            >
              Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Feedback</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
              className="text-gray-600 mt-4 text-lg max-w-xl"
            >
              Don't just take my word for it. Here's what people are saying about our collaborations.
            </motion.p>
          </div>
          
          {/* Controls */}
          <div className="flex gap-3 hidden md:flex">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
              aria-label="Previous testimonials"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
              aria-label="Next testimonials"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="relative w-full z-10">
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar px-6 md:px-12 pb-12 pt-4 gap-6"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05 }}
              className="shrink-0 w-[85vw] md:w-[400px] snap-center bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <Quote size={32} className="text-blue-100 mb-6" />
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  "{testimonial.content}"
                </p>
              </div>
              <div>
                <h4 className="text-gray-900 font-bold">{testimonial.name}</h4>
                <p className="text-gray-500 text-sm mt-1">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Mobile Controls */}
      <div className="flex justify-center gap-4 mt-4 md:hidden relative z-10">
        <button
          onClick={() => scroll('left')}
          className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
          aria-label="Previous testimonials"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => scroll('right')}
          className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
          aria-label="Next testimonials"
        >
          <ChevronRight size={24} />
        </button>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}

