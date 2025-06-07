
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: '🛠️',
      title: 'Custom Laravel Development',
      description: 'REST APIs • Payment Systems • Inventory Management • Admin Panels',
      details: 'Full-stack Laravel applications tailored to your business needs with clean, maintainable code following SOLID principles.'
    },
    {
      icon: '⚡',
      title: 'Legacy System Modernization',
      description: 'SOLID refactoring • MySQL optimization • Tech debt cleanup',
      details: 'Transform outdated codebases into modern, scalable solutions while maintaining business continuity.'
    },
    {
      icon: '📦',
      title: 'Full-Cycle SaaS Development',
      description: 'From database design to deployment - Specializing in B2B tools',
      details: 'End-to-end SaaS platform development including architecture, implementation, and deployment strategies.'
    }
  ];

  return (
    <section id="services" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Freelance Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Specialized Laravel development services for businesses looking to scale their web applications
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="hover-scale bg-card border-border hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="text-4xl mb-4">{service.icon}</div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-600 font-semibold mb-3">{service.description}</p>
                <p className="text-muted-foreground">{service.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
