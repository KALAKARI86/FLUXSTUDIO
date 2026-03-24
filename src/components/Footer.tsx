import React from 'react';
import { Github, Linkedin, Twitter, Dribbble } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 md:px-12 bg-primary border-t border-gray-200 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold tracking-tighter text-gray-900">
          FLUX<span className="text-gradient">.STUDIO</span>
        </a>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="w-10 h-10 rounded-full liquid-button flex items-center justify-center text-gray-600 hover:text-gray-900"
            aria-label="Twitter"
          >
            <Twitter size={18} />
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full liquid-button flex items-center justify-center text-gray-600 hover:text-gray-900"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full liquid-button flex items-center justify-center text-gray-600 hover:text-gray-900"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full liquid-button flex items-center justify-center text-gray-600 hover:text-gray-900"
            aria-label="Dribbble"
          >
            <Dribbble size={18} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          &copy; {currentYear} Flux Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
