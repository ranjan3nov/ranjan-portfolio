
import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Alok Ranjan</h3>
              <p className="text-muted-foreground mb-4">
                Laravel Backend Developer specializing in REST APIs, SaaS development, and legacy system modernization.
              </p>
              <div className="flex space-x-4">
                <a 
                  href="https://linkedin.com/in/ranjan3nov" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-blue-600 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="https://github.com/ranjan3nov" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-blue-600 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Services</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Custom Laravel Development</li>
                <li>REST API Development</li>
                <li>Legacy System Modernization</li>
                <li>SaaS Platform Development</li>
                <li>Database Design & Optimization</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Contact Info</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>Gorakhpur, India</p>
                <a href="mailto:ranjan3nov@gmail.com" className="block hover:text-blue-600 transition-colors">
                  ranjan3nov@gmail.com
                </a>
                <a href="tel:+919935917682" className="block hover:text-blue-600 transition-colors">
                  +91 9935917682
                </a>
                <a 
                  href="https://ranjan3nov.in/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block hover:text-blue-600 transition-colors"
                >
                  Portfolio Website
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center">
            <p className="text-muted-foreground">
              © 2025 Alok Ranjan. All rights reserved. | Built with React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
