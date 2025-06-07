
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const projects = [
    {
      title: 'Enterprise Inventory System',
      role: 'Backend + UI Lead',
      description: 'Led Full Billing & Inventory Management System',
      results: [
        'Multi-warehouse tracking system',
        'RESTful APIs for payments/orders',
        'Modular sales/vendor logic'
      ],
      tech: ['Laravel', 'PHP', 'MySQL'],
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop',
      alt: 'Enterprise Inventory System Case Study - Alok Ranjan Laravel Portfolio'
    },
    {
      title: 'Microfinance Management System',
      role: 'Full-stack Developer',
      description: 'Finance Platform',
      results: [
        'Loan lifecycle automation',
        'Collection agent RBAC',
        'Cashbook analytics'
      ],
      tech: ['Laravel', 'Vue', 'MySQL'],
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop',
      alt: 'Microfinance Management System - Laravel SaaS Development'
    }
  ];

  return (
    <section id="projects" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-world Laravel applications delivering measurable business results
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover-scale bg-card border-border hover:shadow-xl transition-all duration-300">
              <div className="aspect-video bg-muted overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.alt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                  <Badge variant="secondary" className="text-xs">{project.role}</Badge>
                </div>
                <p className="text-muted-foreground">{project.description}</p>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h4 className="font-semibold text-foreground mb-2">Key Results:</h4>
                  <ul className="space-y-1">
                    {project.results.map((result, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-foreground mb-2">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button variant="outline" className="w-full hover:bg-blue-600 hover:text-white transition-colors">
                  View Case Study
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
