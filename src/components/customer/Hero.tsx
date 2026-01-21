import { Link } from 'react-router-dom';
import Button from '../shared/Button';

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden">
      {/* Background with decorative circles */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-accent-50 -z-10">
        <div className="absolute w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-gradient-radial from-primary-200/50 to-transparent -top-[150px] sm:-top-[200px] -right-[150px] sm:-right-[200px]"></div>
        <div className="absolute w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-radial from-accent-200/50 to-transparent -bottom-[100px] sm:-bottom-[150px] -left-[100px] sm:-left-[150px]"></div>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 sm:py-16">
          {/* Hero Text */}
          <div className="z-10 animate-slide-up text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-4 sm:mb-6 leading-tight">
              Fresh Homemade Cakes<br />
              <span className="text-gradient">In Just 1 Hour!</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Delicious, custom-made cakes for every celebration.
              From birthdays to weddings, we create magic in your kitchen.
            </p>
            <div className="flex gap-3 sm:gap-4 flex-wrap justify-center lg:justify-start">
              <Link to="/cakes">
                <Button variant="primary" size="lg">
                  Browse Cakes
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Image - Hidden on mobile to prevent layout division */}
          <div className="hidden lg:flex justify-center items-center animate-float w-full h-full">
            <div className="text-[200px] xl:text-[260px] leading-none">
              🎂
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

