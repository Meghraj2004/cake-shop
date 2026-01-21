import { useState } from 'react';
import { trackInquiry } from '../../services/inquiryService';
import { openWhatsApp } from '../../utils/whatsapp';
import type { Cake } from '../../types';

interface CakeCardProps {
  cake: Cake;
  whatsappNumber: string;
  onCardClick: () => void;
}

const CakeCard: React.FC<CakeCardProps> = ({ cake, whatsappNumber, onCardClick }) => {
  const [isInquiring, setIsInquiring] = useState(false);

  const handleInquiry = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    setIsInquiring(true);
    
    // Track the inquiry
    await trackInquiry(cake.id, cake.name);
    
    // Open WhatsApp
    openWhatsApp(whatsappNumber, cake.name);
    
    setTimeout(() => setIsInquiring(false), 1000);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer animate-scale-in" onClick={onCardClick}>
      <div className="relative overflow-hidden group">
        <img 
          src={cake.images && cake.images.length > 0 ? cake.images[0] : 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23ddd" width="400" height="400"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E'} 
          alt={cake.name} 
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        {!cake.isAvailable && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Unavailable</div>
        )}
        <div className="absolute top-4 left-4 bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">{cake.category}</div>
        {cake.images && cake.images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs">+{cake.images.length - 1} photos</div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-heading font-bold mb-2 text-gray-900">{cake.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{cake.description}</p>
        
        <div className="flex justify-between items-center mb-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">Prep Time:</span>
            <span className="font-semibold text-gray-900">{cake.preparationTime} min</span>
          </div>
          {cake.basePrice && (
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Starting at:</span>
              <span className="font-semibold text-primary-600">₹{cake.basePrice}</span>
            </div>
          )}
        </div>
        
        {cake.flavors.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {cake.flavors.slice(0, 3).map((flavor, idx) => (
              <span key={idx} className="bg-accent-100 text-secondary-700 px-3 py-1 rounded-full text-xs font-medium">{flavor}</span>
            ))}
            {cake.flavors.length > 3 && (
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">+{cake.flavors.length - 3} more</span>
            )}
          </div>
        )}
        
        <button 
          className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleInquiry}
          disabled={!cake.isAvailable || isInquiring}
        >
          {isInquiring ? 'Opening WhatsApp...' : '💬 Inquire on WhatsApp'}
        </button>
      </div>
    </div>
  );
};

export default CakeCard;
