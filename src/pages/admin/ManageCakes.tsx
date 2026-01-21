import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCakes } from '../../hooks/useCakes';
import { createCake, updateCake, deleteCake } from '../../services/cakeService';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import Modal from '../../components/shared/Modal';
import CakeForm from '../../components/admin/CakeForm';
import type { Cake, CakeFormData } from '../../types'

const ManageCakes = () => {
  const { user, loading: authLoading } = useAuth();
  const { cakes, loading: cakesLoading, refetch } = useCakes();
  const navigate = useNavigate();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCake, setEditingCake] = useState<Cake | undefined>();
  const [deletingCake, setDeletingCake] = useState<Cake | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/admin/login');
    }
  }, [user, authLoading, navigate]);

  const handleAddCake = async (data: CakeFormData) => {
    await createCake(data);
    setIsFormOpen(false);
    refetch();
  };

  const handleUpdateCake = async (data: CakeFormData) => {
    if (editingCake) {
      await updateCake(editingCake.id, data);
      setIsFormOpen(false);
      setEditingCake(undefined);
      refetch();
    }
  };

  const handleDeleteCake = async () => {
    if (deletingCake) {
      await deleteCake(deletingCake.id);
      setDeletingCake(null);
      refetch();
    }
  };

  const openAddForm = () => {
    setEditingCake(undefined);
    setIsFormOpen(true);
  };

  const openEditForm = (cake: Cake) => {
    setEditingCake(cake);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingCake(undefined);
  };

  const filteredCakes = cakes.filter(cake =>
    cake.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cake.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (authLoading || cakesLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container px-6 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h1 className="brand-name text-3xl">Sulakshicakewale</h1>
            <a href="/admin/dashboard" className="px-6 py-2 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150">
              ← Dashboard
            </a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container px-6 py-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <h2 className="text-4xl font-heading font-bold text-gray-900">Manage Cakes</h2>
          <button onClick={openAddForm} className="px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-glow">
            + Add New Cake
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search cakes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition-colors duration-150"
          />
        </div>

        {/* Table - Desktop */}
        <div className="hidden lg:block bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Image</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Price</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Inquiries</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCakes.map((cake) => (
                  <tr key={cake.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4">
                      <img 
                        src={cake.images && cake.images.length > 0 ? cake.images[0] : 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="60" height="60"%3E%3Crect fill="%23ddd" width="60" height="60"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em" font-size="10"%3ENo Image%3C/text%3E%3C/svg%3E'} 
                        alt={cake.name} 
                        className="w-16 h-16 object-cover rounded-lg" 
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-xs">
                        <div className="font-semibold text-gray-900">{cake.name}</div>
                        <div className="text-sm text-gray-600 truncate">{cake.description.substring(0, 50)}...</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">{cake.category}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      {cake.basePrice ? `₹${cake.basePrice}` : 'On Request'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${cake.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {cake.isAvailable ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">{cake.inquiryCount || 0}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditForm(cake)}
                          className="w-10 h-10 flex items-center justify-center bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors duration-150"
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => setDeletingCake(cake)}
                          className="w-10 h-10 flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors duration-150"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredCakes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No cakes found</p>
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="px-6 py-2 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150">
                  Clear Search
                </button>
              )}
            </div>
          )}
        </div>

        {/* Cards - Mobile/Tablet */}
        <div className="lg:hidden space-y-4">
          {filteredCakes.map((cake) => (
            <div key={cake.id} className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex gap-4 mb-4">
                <img 
                  src={cake.images && cake.images.length > 0 ? cake.images[0] : 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Crect fill="%23ddd" width="80" height="80"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em" font-size="12"%3ENo Image%3C/text%3E%3C/svg%3E'} 
                  alt={cake.name} 
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0" 
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">{cake.name}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-2">{cake.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs font-medium">{cake.category}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${cake.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {cake.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{cake.basePrice ? `₹${cake.basePrice}` : 'On Request'}</span>
                  <span className="mx-2">•</span>
                  <span>{cake.inquiryCount || 0} inquiries</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditForm(cake)}
                    className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors duration-150 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDeletingCake(cake)}
                    className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors duration-150 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredCakes.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-600 mb-4">No cakes found</p>
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="px-6 py-2 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150">
                  Clear Search
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingCake ? 'Edit Cake' : 'Add New Cake'}
        size="lg"
      >
        <CakeForm
          cake={editingCake}
          onSubmit={editingCake ? handleUpdateCake : handleAddCake}
          onCancel={closeForm}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingCake}
        onClose={() => setDeletingCake(null)}
        title="Delete Cake"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">Are you sure you want to delete <strong>{deletingCake?.name}</strong>?</p>
          <p className="text-red-600 text-sm">This action cannot be undone.</p>
          <div className="flex gap-3 justify-end pt-4">
            <button onClick={() => setDeletingCake(null)} className="px-6 py-2 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150">
              Cancel
            </button>
            <button onClick={handleDeleteCake} className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors duration-150">
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ManageCakes;
