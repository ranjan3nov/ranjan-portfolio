
import React from 'react';

const Highlights = () => {
  const highlights = [
    'Refactored legacy Laravel codebase using SOLID principles',
    'Built Artisan commands & queued jobs for DCYPHR Digital',
    'Developed responsive admin panels with Blade templates',
    'Mentored 10+ neurodiverse students in programming'
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Professional Highlights
            </h2>
            <p className="text-xl text-muted-foreground">
              Key achievements in Laravel development and team leadership
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <p className="text-foreground font-medium">{highlight}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-6 p-6 bg-card rounded-lg border border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">1.5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">10+</div>
                <div className="text-sm text-muted-foreground">Students Mentored</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">100%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
