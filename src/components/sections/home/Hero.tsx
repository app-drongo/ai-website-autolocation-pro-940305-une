'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChevronDown, MapPin, Calendar, Users, Star } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const heroImages = [
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&h=1080&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&h=1080&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1494905998402-395d579af36f?w=1920&h=1080&fit=crop&auto=format',
  ];

  const features = [
    { icon: MapPin, text: 'Livraison gratuite', subtext: 'Dans toute la ville' },
    { icon: Calendar, text: 'Réservation flexible', subtext: 'Annulation gratuite' },
    { icon: Users, text: 'Service 24/7', subtext: 'Support client dédié' },
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToFlotte = () => {
    const flotteSection = document.getElementById('flotte');
    if (flotteSection) {
      flotteSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Luxury car ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/60 backdrop-blur-[1px]" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <div
            className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              <span data-editable="hero-title-1" className="block">
                Votre voyage commence
              </span>
              <span
                data-editable="hero-title-2"
                className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
              >
                avec AutoLux
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <div
            className={`transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              <span data-editable="hero-subtitle">
                Découvrez notre flotte premium de véhicules de luxe. Location simple, service
                exceptionnel, expérience inoubliable.
              </span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className={`transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                onClick={() => navigate('/reservation')}
              >
                <span data-editable="cta-primary">Réserver maintenant</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-foreground/20 text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-lg font-semibold rounded-lg backdrop-blur-sm transition-all duration-300"
                onClick={scrollToFlotte}
              >
                <span data-editable="cta-secondary">Voir la flotte</span>
              </Button>
            </div>
          </div>

          {/* Features Cards */}
          <div
            className={`transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="bg-card/80 backdrop-blur-sm border-border/50 p-6 hover:bg-card/90 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-primary/10 p-3 rounded-full mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-card-foreground mb-2">
                      <span data-editable={`feature-${index}-title`}>{feature.text}</span>
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable={`feature-${index}-subtitle`}>{feature.subtext}</span>
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Trust Indicators */}
          <div
            className={`transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-medium">
                  <span data-editable="rating">4.9/5 sur 2,847 avis</span>
                </span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-border" />
              <div className="text-sm font-medium">
                <span data-editable="vehicles-count">Plus de 200 véhicules disponibles</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-border" />
              <div className="text-sm font-medium">
                <span data-editable="experience">15 ans d'expérience</span>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <button
              onClick={scrollToFlotte}
              className="mt-16 mx-auto block text-muted-foreground hover:text-foreground transition-colors duration-300 group"
              aria-label="Scroll to fleet section"
            >
              <div className="flex flex-col items-center gap-2">
                <span className="text-sm font-medium">
                  <span data-editable="scroll-text">Découvrir nos véhicules</span>
                </span>
                <ChevronDown className="w-5 h-5 animate-bounce group-hover:animate-none group-hover:translate-y-1 transition-transform duration-300" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? 'bg-primary w-8'
                  : 'bg-foreground/30 hover:bg-foreground/50'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
