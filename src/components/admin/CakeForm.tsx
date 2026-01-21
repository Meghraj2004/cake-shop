import { useState } from 'react';
import { compressImage } from '../../services/imageService';
import type { Cake, CakeFormData, CakeCategory } from '../../types';

interface CakeFormProps {
  cake?: Cake;
  onSubmit: (data: CakeFormData) => Promise<void>;
  onCancel: () => void;
}

const CakeForm: React.FC<CakeFormProps> = ({ cake, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<CakeFormData>({
    name: cake?.name || '',
    description: cake?.description || '',
    category: cake?.category || 'Birthday',
    basePrice: cake?.basePrice,
    images: cake?.images || [],
    flavors: cake?.flavors || [],
    sizes: cake?.sizes || [],
    isAvailable: cake?.isAvailable ?? true,
    preparationTime: cake?.preparationTime || 60,
    tags: cake?.tags || []
  });

  const [flavorInput, setFlavorInput] = useState('');
  const [sizeInput, setSizeInput] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories: CakeCategory[] = ['Birthday', 'Wedding', 'Anniversary', 'Custom', 'Special'];

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      setLoading(true);
      setError('');
      
      const compressedImages: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const compressed = await compressImage(files[i]);
        compressedImages.push(compressed);
      }
      
      setFormData({ ...formData, images: [...formData.images, ...compressedImages] });
    } catch (err: any) {
      setError(err.message || 'Failed to upload images');
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (index: number) => {
    setFormData({ ...formData, images: formData.images.filter((_, i) => i !== index) });
  };

  const addFlavor = () => {
    if (flavorInput.trim()) {
      setFormData({ ...formData, flavors: [...formData.flavors, flavorInput.trim()] });
      setFlavorInput('');
    }
  };

  const removeFlavor = (index: number) => {
    setFormData({ ...formData, flavors: formData.flavors.filter((_, i) => i !== index) });
  };

  const addSize = () => {
    if (sizeInput.trim()) {
      setFormData({ ...formData, sizes: [...formData.sizes, sizeInput.trim()] });
      setSizeInput('');
    }
  };

  const removeSize = (index: number) => {
    setFormData({ ...formData, sizes: formData.sizes.filter((_, i) => i !== index) });
  };

  const addTag = () => {
    if (tagInput.trim()) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const removeTag = (index: number) => {
    setFormData({ ...formData, tags: formData.tags.filter((_, i) => i !== index) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setError('Cake name is required');
      return;
    }
    
    if (formData.images.length === 0) {
      setError('At least one cake image is required');
      return;
    }

    if (formData.flavors.length === 0) {
      setError('At least one flavor is required');
      return;
    }

    if (formData.sizes.length === 0) {
      setError('At least one size is required');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await onSubmit(formData);
    } catch (err: any) {
      setError(err.message || 'Failed to save cake');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto px-1">
      {error && (
        <div className="bg-red-50 border-2 border-red-500 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Cake Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Cake Name *</label>
        <input
          type="text"
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
        <textarea
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150 min-h-[100px]"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
      </div>

      {/* Category, Price, Prep Time */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
          <select
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as CakeCategory })}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Base Price (₹)</label>
          <input
            type="number"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
            value={formData.basePrice || ''}
            onChange={(e) => setFormData({ ...formData, basePrice: e.target.value ? Number(e.target.value) : undefined })}
            min="0"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Preparation Time (min) *</label>
          <input
            type="number"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
            value={formData.preparationTime}
            onChange={(e) => setFormData({ ...formData, preparationTime: Number(e.target.value) })}
            min="1"
            required
          />
        </div>
      </div>

      {/* Images */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Cake Images * (You can select multiple)</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
          multiple
        />
        {formData.images.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
            {formData.images.map((img, idx) => (
              <div key={idx} className="relative group">
                <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-32 object-cover rounded-lg" />
                <button 
                  type="button" 
                  onClick={() => removeImage(idx)} 
                  className="absolute top-2 right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Flavors */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Flavors *</label>
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
            value={flavorInput}
            onChange={(e) => setFlavorInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFlavor())}
            placeholder="Add flavor and press Enter"
          />
          <button type="button" onClick={addFlavor} className="px-6 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150">
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {formData.flavors.map((flavor, idx) => (
            <span key={idx} className="bg-accent-100 text-secondary-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
              {flavor}
              <button type="button" onClick={() => removeFlavor(idx)} className="hover:text-red-600">×</button>
            </span>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Sizes *</label>
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
            value={sizeInput}
            onChange={(e) => setSizeInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSize())}
            placeholder="e.g., 1kg, 2kg"
          />
          <button type="button" onClick={addSize} className="px-6 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150">
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {formData.sizes.map((size, idx) => (
            <span key={idx} className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
              {size}
              <button type="button" onClick={() => removeSize(idx)} className="hover:text-red-600">×</button>
            </span>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Tags</label>
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            placeholder="Add tag and press Enter"
          />
          <button type="button" onClick={addTag} className="px-6 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150">
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {formData.tags.map((tag, idx) => (
            <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium flex items-center gap-2">
              {tag}
              <button type="button" onClick={() => removeTag(idx)} className="hover:text-red-600">×</button>
            </span>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isAvailable}
            onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
            className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <span className="text-sm font-semibold text-gray-700">Available for orders</span>
        </label>
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 justify-end pt-4 border-t border-gray-200 sticky bottom-0 bg-white">
        <button type="button" onClick={onCancel} className="px-6 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150" disabled={loading}>
          Cancel
        </button>
        <button type="submit" className="px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed" disabled={loading}>
          {loading ? 'Saving...' : cake ? 'Update Cake' : 'Add Cake'}
        </button>
      </div>
    </form>
  );
};

export default CakeForm;
