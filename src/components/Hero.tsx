
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Github, Linkedin } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in">
            Alok Ranjan
          </h1>
          <h2 className="text-2xl md:text-3xl text-blue-600 font-semibold mb-4 animate-fade-in">
            Laravel Backend Developer | REST API Specialist | Business Solutions Architect
          </h2>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
            1.5+ years building scalable web applications, RESTful APIs & enterprise tools
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-4 mb-8 text-sm text-muted-foreground">
            <span>Gorakhpur, India</span>
            <span>•</span>
            <a href="mailto:ranjan3nov@gmail.com" className="hover:text-blue-600 transition-colors">
              ranjan3nov@gmail.com
            </a>
            <span>•</span>
            <a href="tel:+919935917682" className="hover:text-blue-600 transition-colors">
              +91 9935917682
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 mb-8">
            <a 
              href="https://ranjan3nov.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 transition-colors underline underline-offset-4"
            >
              Portfolio
            </a>
            <a 
              href="https://linkedin.com/in/ranjan3nov" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a 
              href="https://github.com/ranjan3nov" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              <Github size={16} />
              GitHub
            </a>
            <a 
              href="https://medium.com/@ranjan3nov" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 transition-colors underline underline-offset-4"
            >
              Medium
            </a>
          </div>

          <Button 
            onClick={scrollToContact}
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg animate-fade-in"
          >
            Hire for Your Project
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
