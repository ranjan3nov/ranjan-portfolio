
import React from 'react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <h1 className="text-xl font-bold text-foreground">Alok Ranjan</h1>
            <div className="hidden md:flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Gorakhpur, India</span>
              <span>•</span>
              <a href="mailto:ranjan3nov@gmail.com" className="hover:text-foreground transition-colors">
                ranjan3nov@gmail.com
              </a>
              <span>•</span>
              <a href="tel:+919935917682" className="hover:text-foreground transition-colors">
                +91 9935917682
              </a>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </a>
            <a href="https://ranjan3nov.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Portfolio
            </a>
            <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700">
              Get In Touch
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
