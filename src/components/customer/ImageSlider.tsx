import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { CakeCategory } from '../../types';

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Slider data with categories matching the CakeCategory type
  const slides: Array<{
    title: string;
    description: string;
    color: string;
    category: CakeCategory;
  }> = [
    {
      title: 'Birthday Cakes',
      description: 'Custom designs for your special day',
      color: '#FFB6C1',
      category: 'Birthday'
    },
    {
      title: 'Wedding Cakes',
      description: 'Elegant multi-tier masterpieces',
      color: '#DDA0DD',
      category: 'Wedding'
    },
    {
      title: 'Anniversary Cakes',
      description: 'Celebrate love with sweetness',
      color: '#F0E68C',
      category: 'Anniversary'
    },
    {
      title: 'Custom Cakes',
      description: 'Your imagination, our creation',
      color: '#FFD700',
      category: 'Custom'
    },
    {
      title: 'Special Occasions',
      description: 'Make every moment memorable',
      color: '#FFA07A',
      category: 'Special'
    }
  ];

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  return (
    <section className="py-12 sm:py-16 bg-gray-100">
      <div className="container relative">
        <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden rounded-2xl">
          {slides.map((slide, index) => (
            <Link
              key={index}
              to={`/cakes?category=${slide.category}`}
              className={`absolute inset-0 transition-all duration-500 ease-in-out flex items-center justify-center ${
                index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
              }`}
              style={{ backgroundColor: slide.color }}
            >
              <div className="text-center text-white p-4 sm:p-6 md:p-8">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-3 sm:mb-4 animate-float">🎂</div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-1 sm:mb-2">{slide.title}</h3>
                <p className="text-base sm:text-lg md:text-xl">{slide.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button 
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center text-2xl sm:text-3xl text-gray-800 transition-all duration-200 hover:scale-110 z-10" 
          onClick={goToPrevious}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button 
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center text-2xl sm:text-3xl text-gray-800 transition-all duration-200 hover:scale-110 z-10" 
          onClick={goToNext}
          aria-label="Next slide"
        >
          ›
        </button>

        {/* Dots Navigation */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-white w-6 sm:w-8' : 'bg-white/50 hover:bg-white/75'
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageSlider;
