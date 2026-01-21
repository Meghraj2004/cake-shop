import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-[1020] bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 md:h-20">
          {/* Logo - Responsive text sizing */}
          <Link 
            to="/" 
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold font-accent bg-gradient-primary bg-clip-text text-transparent no-underline flex-shrink-0 max-w-[60%] sm:max-w-none truncate sm:whitespace-normal" 
            onClick={closeMenu}
          >
            Sulakshimicakewale
          </Link>
          
          {/* Mobile menu button - visible on small and medium screens */}
          <button 
            className="lg:hidden text-2xl sm:text-3xl text-gray-800 p-2 hover:bg-gray-100 rounded-lg transition-colors z-[1001] flex-shrink-0" 
            onClick={toggleMenu} 
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
          
          {/* Desktop menu - visible on large screens */}
          <div className="hidden lg:flex lg:gap-6 xl:gap-8 lg:items-center">
            <Link 
              to="/" 
              className="text-gray-800 font-medium py-2 px-4 rounded-lg transition-all duration-150 hover:bg-primary-50 hover:text-primary-700 text-base xl:text-lg" 
            >
              Home
            </Link>
            <Link 
              to="/cakes" 
              className="text-gray-800 font-medium py-2 px-4 rounded-lg transition-all duration-150 hover:bg-primary-50 hover:text-primary-700 text-base xl:text-lg" 
            >
              Cakes
            </Link>
            <Link 
              to="/about" 
              className="text-gray-800 font-medium py-2 px-4 rounded-lg transition-all duration-150 hover:bg-primary-50 hover:text-primary-700 text-base xl:text-lg" 
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-800 font-medium py-2 px-4 rounded-lg transition-all duration-150 hover:bg-primary-50 hover:text-primary-700 text-base xl:text-lg" 
            >
              Contact
            </Link>
          </div>
          
          {/* Mobile/Tablet slide-in menu */}
          <div 
            className={`
              lg:hidden
              fixed top-0 right-0
              w-[75%] sm:w-[60%] md:w-[50%] max-w-[320px] 
              h-screen bg-white
              flex flex-col items-start 
              pt-20 sm:pt-24 px-6 sm:px-8 
              shadow-2xl
              transition-all duration-300 ease-in-out 
              z-[1000]
              overflow-y-auto
              ${isMenuOpen ? 'translate-x-0 opacity-100 visible' : 'translate-x-full opacity-0 invisible'}
            `}
          >
            <Link 
              to="/" 
              className="text-gray-800 font-medium py-3 sm:py-4 px-4 rounded-lg transition-all duration-150 hover:bg-primary-50 hover:text-primary-700 w-full text-left text-base sm:text-lg border-b border-gray-100" 
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link 
              to="/cakes" 
              className="text-gray-800 font-medium py-3 sm:py-4 px-4 rounded-lg transition-all duration-150 hover:bg-primary-50 hover:text-primary-700 w-full text-left text-base sm:text-lg border-b border-gray-100" 
              onClick={closeMenu}
            >
              Cakes
            </Link>
            <Link 
              to="/about" 
              className="text-gray-800 font-medium py-3 sm:py-4 px-4 rounded-lg transition-all duration-150 hover:bg-primary-50 hover:text-primary-700 w-full text-left text-base sm:text-lg border-b border-gray-100" 
              onClick={closeMenu}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-800 font-medium py-3 sm:py-4 px-4 rounded-lg transition-all duration-150 hover:bg-primary-50 hover:text-primary-700 w-full text-left text-base sm:text-lg" 
              onClick={closeMenu}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
      
      {/* Overlay to close menu when clicking outside */}
      {isMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-[999] transition-opacity duration-300" 
          onClick={closeMenu}
          aria-hidden="true"
        ></div>
      )}
    </nav>
  );
};

export default Navbar;

