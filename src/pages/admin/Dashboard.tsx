import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCakes } from '../../hooks/useCakes';
import { useInquiries } from '../../hooks/useInquiries';
import LoadingSpinner from '../../components/shared/LoadingSpinner';

const AdminDashboard = () => {
  const { user, loading: authLoading, logout } = useAuth();
  const { cakes, loading: cakesLoading } = useCakes();
  const { stats, loading: inquiriesLoading } = useInquiries();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/admin/login');
    }
  }, [user, authLoading, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  if (authLoading || cakesLoading || inquiriesLoading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!user) {
    return null;
  }

  const totalCakes = cakes.length;
  const availableCakes = cakes.filter(c => c.isAvailable).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container px-6 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h1 className="brand-name text-3xl">Sulakshimicakewale</h1>
            <button 
              onClick={handleLogout} 
              className="px-6 py-2 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-150"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container px-6 py-8">
        <h2 className="text-4xl font-heading font-bold mb-8 text-gray-900">Dashboard</h2>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-4">
              <div className="text-5xl">🎂</div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">{totalCakes}</h3>
                <p className="text-gray-600">Total Cakes</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-4">
              <div className="text-5xl">✅</div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">{availableCakes}</h3>
                <p className="text-gray-600">Available Cakes</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-4">
              <div className="text-5xl">💬</div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">{stats?.totalInquiries || 0}</h3>
                <p className="text-gray-600">Total Inquiries</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-4">
              <div className="text-5xl">📊</div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">{stats?.thisMonth || 0}</h3>
                <p className="text-gray-600">This Month</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h3 className="text-2xl font-heading font-bold mb-6 text-gray-900">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link 
              to="/admin/cakes" 
              className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">🎂</div>
              <h4 className="text-2xl font-heading font-bold mb-2 text-gray-900">Manage Cakes</h4>
              <p className="text-gray-600">Add, edit, or delete cakes</p>
            </Link>
            
            <Link 
              to="/admin/inquiries" 
              className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">📊</div>
              <h4 className="text-2xl font-heading font-bold mb-2 text-gray-900">View Inquiries</h4>
              <p className="text-gray-600">Track customer inquiries</p>
            </Link>
          </div>
        </div>

        {/* Most Inquired Cakes */}
        {stats && stats.mostInquired.length > 0 && (
          <div className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-heading font-bold mb-6 text-gray-900">Most Inquired Cakes</h3>
            <div className="space-y-4">
              {stats.mostInquired.map((item, idx) => (
                <div 
                  key={item.cakeId} 
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex items-center justify-center w-10 h-10 bg-primary-500 text-white rounded-full font-bold">
                      #{idx + 1}
                    </span>
                    <span className="font-semibold text-gray-900 text-lg">{item.cakeName}</span>
                  </div>
                  <span className="text-gray-600 font-medium">{item.count} inquiries</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

