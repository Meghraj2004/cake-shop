import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/customer/Navbar';
import Footer from '../components/customer/Footer';
import CakeCard from '../components/customer/CakeCard';
import CakeDetailModal from '../components/customer/CakeDetailModal';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import { useCakes } from '../hooks/useCakes';
import type { CakeCategory, Cake } from '../types';

const Cakes = () => {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<CakeCategory | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCake, setSelectedCake] = useState<Cake | null>(null);
  
  // Read category from URL query parameter
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    console.log('URL category param:', categoryParam);
    if (categoryParam && ['Birthday', 'Wedding', 'Anniversary', 'Custom', 'Special'].includes(categoryParam)) {
      setSelectedCategory(categoryParam as CakeCategory);
      console.log('Setting category to:', categoryParam);
    }
  }, [searchParams]);
  
  const { cakes, loading } = useCakes({ 
    category: selectedCategory,
    searchTerm 
  });
  
  console.log('Selected category:', selectedCategory);
  console.log('Cakes returned:', cakes.length, cakes.map(c => ({ name: c.name, category: c.category })));
  
  const whatsappNumber = '919284659587';

  const categories: (CakeCategory | 'All')[] = ['All', 'Birthday', 'Wedding', 'Anniversary', 'Custom', 'Special'];

  const handleCategoryChange = (category: CakeCategory | 'All') => {
    setSelectedCategory(category === 'All' ? undefined : category);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 py-12 bg-gray-50">
        <div className="container px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-heading font-bold mb-4">
              Our <span className="text-gradient">Cakes</span>
            </h1>
            <p className="text-xl text-gray-600">
              Explore our delicious collection of homemade cakes
            </p>
          </div>
          
          <div className="mb-8 space-y-4">
            <div className="max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search cakes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
              />
            </div>
            
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                    selectedCategory === category || (category === 'All' && !selectedCategory)
                      ? 'bg-gradient-primary text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <>
              <div className="text-center text-gray-600 mb-6">
                Showing {cakes.length} {cakes.length === 1 ? 'cake' : 'cakes'}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cakes.map((cake) => (
                  <CakeCard 
                    key={cake.id} 
                    cake={cake} 
                    whatsappNumber={whatsappNumber}
                    onCardClick={() => setSelectedCake(cake)}
                  />
                ))}
              </div>
              
              {cakes.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-xl text-gray-600 mb-6">No cakes found matching your criteria.</p>
                  <button 
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-primary text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-glow"
                    onClick={() => {
                      setSelectedCategory(undefined);
                      setSearchTerm('');
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      
      <Footer />
      
      {selectedCake && (
        <CakeDetailModal
          cake={selectedCake}
          whatsappNumber={whatsappNumber}
          onClose={() => setSelectedCake(null)}
        />
      )}
    </div>
  );
};

export default Cakes;
