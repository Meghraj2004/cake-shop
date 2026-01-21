import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useInquiries } from '../../hooks/useInquiries';
import LoadingSpinner from '../../components/shared/LoadingSpinner';

const Inquiries = () => {
  const { user, loading: authLoading } = useAuth();
  const { inquiries, stats, loading: inquiriesLoading } = useInquiries();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/admin/login');
    }
  }, [user, authLoading, navigate]);

  if (authLoading || inquiriesLoading) {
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
        <h2 className="text-4xl font-heading font-bold mb-8 text-gray-900">Inquiries</h2>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-center">
              <h3 className="text-4xl font-bold text-gray-900 mb-2">{stats?.totalInquiries || 0}</h3>
              <p className="text-gray-600">Total Inquiries</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-center">
              <h3 className="text-4xl font-bold text-gray-900 mb-2">{stats?.thisMonth || 0}</h3>
              <p className="text-gray-600">This Month</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-center">
              <h3 className="text-4xl font-bold text-gray-900 mb-2">{stats?.thisWeek || 0}</h3>
              <p className="text-gray-600">This Week</p>
            </div>
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="bg-white rounded-xl p-8 shadow-md">
          <h3 className="text-2xl font-heading font-bold mb-6 text-gray-900">Recent Inquiries</h3>
          <div className="space-y-3">
            {inquiries.slice(0, 10).map((inquiry) => (
              <div 
                key={inquiry.id} 
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150"
              >
                <span className="font-semibold text-gray-900 text-lg">{inquiry.cakeName}</span>
                <span className="text-gray-600 font-medium">
                  {inquiry.timestamp.toDate().toLocaleDateString()}
                </span>
              </div>
            ))}
            {inquiries.length === 0 && (
              <div className="text-center py-12 text-gray-600">
                No inquiries yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inquiries;
