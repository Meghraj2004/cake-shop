import React, { useState } from 'react';
import type { Cake } from '../../types';
import { trackInquiry } from '../../services/inquiryService';
import { openWhatsApp } from '../../utils/whatsapp';

interface CakeDetailModalProps {
  cake: Cake;
  whatsappNumber: string;
  onClose: () => void;
}

const CakeDetailModal: React.FC<CakeDetailModalProps> = ({ cake, whatsappNumber, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isInquiring, setIsInquiring] = useState(false);

  const handleInquiry = async () => {
    setIsInquiring(true);
    await trackInquiry(cake.id, cake.name);
    openWhatsApp(whatsappNumber, cake.name);
    setTimeout(() => setIsInquiring(false), 1000);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % cake.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + cake.images.length) % cake.images.length);
  };

  return (
    <div className="fixed inset-0 z-[1050] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <button 
          className="absolute top-4 right-4 text-4xl text-white hover:text-gray-200 transition-colors duration-150 z-10 w-10 h-10 flex items-center justify-center bg-black/30 rounded-full" 
          onClick={onClose}
        >
          ×
        </button>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-y-auto max-h-[90vh]">
          {/* Image Slider */}
          <div className="relative bg-gray-100 min-h-[400px]">
            <img 
              src={cake.images && cake.images.length > 0 ? cake.images[currentImageIndex] : 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23ddd" width="400" height="400"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E'} 
              alt={`${cake.name} - ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            
            {cake.images && cake.images.length > 1 && (
              <>
                <button 
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center text-2xl text-gray-800 transition-all duration-200" 
                  onClick={prevImage}
                >
                  ‹
                </button>
                <button 
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center text-2xl text-gray-800 transition-all duration-200" 
                  onClick={nextImage}
                >
                  ›
                </button>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {cake.images.map((_, idx) => (
                    <button
                      key={idx}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/75'
                      }`}
                      onClick={() => setCurrentImageIndex(idx)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Details */}
          <div className="p-8 overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-3xl font-heading font-bold text-gray-900">{cake.name}</h2>
              <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold ml-4">{cake.category}</span>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">{cake.description}</p>

            <div className="mb-6">
              <h3 className="text-lg font-heading font-bold mb-3 text-gray-900">Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Preparation Time:</span>
                  <span className="font-semibold text-gray-900">{cake.preparationTime} minutes</span>
                </div>
                {cake.basePrice && (
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Starting Price:</span>
                    <span className="font-semibold text-primary-600">₹{cake.basePrice}</span>
                  </div>
                )}
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Availability:</span>
                  <span className={`font-semibold ${cake.isAvailable ? 'text-green-600' : 'text-red-600'}`}>
                    {cake.isAvailable ? 'Available' : 'Currently Unavailable'}
                  </span>
                </div>
              </div>
            </div>

            {cake.flavors.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-heading font-bold mb-3 text-gray-900">Available Flavors</h3>
                <div className="flex flex-wrap gap-2">
                  {cake.flavors.map((flavor, idx) => (
                    <span key={idx} className="bg-accent-100 text-secondary-700 px-3 py-1 rounded-full text-sm font-medium">{flavor}</span>
                  ))}
                </div>
              </div>
            )}

            {cake.sizes.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-heading font-bold mb-3 text-gray-900">Available Sizes</h3>
                <div className="flex flex-wrap gap-2">
                  {cake.sizes.map((size, idx) => (
                    <span key={idx} className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">{size}</span>
                  ))}
                </div>
              </div>
            )}

            {cake.tags.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-heading font-bold mb-3 text-gray-900">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {cake.tags.map((tag, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">{tag}</span>
                  ))}
                </div>
              </div>
            )}

            <button 
              className="w-full bg-gradient-primary text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              onClick={handleInquiry}
              disabled={!cake.isAvailable || isInquiring}
            >
              {isInquiring ? 'Opening WhatsApp...' : '💬 Inquire on WhatsApp'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CakeDetailModal;
