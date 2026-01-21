import Navbar from '../components/customer/Navbar';
import Footer from '../components/customer/Footer';

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 py-16 bg-gray-50">
        <div className="container px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-heading font-bold mb-4">
              Get In <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-gray-600">
              We'd love to hear from you! Reach out for custom orders or inquiries.
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-md text-center animate-slide-in-left">
                <div className="text-5xl mb-4">📧</div>
                <h3 className="text-xl font-heading font-bold mb-2 text-gray-900">Email</h3>
                <p className="text-gray-600 mb-4">info@sulakshicakewale.com</p>
                <a href="mailto:info@sulakshicakewale.com" className="text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-150">
                  Send Email
                </a>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-md text-center animate-slide-in-left animate-delay-100">
                <div className="text-5xl mb-4">📱</div>
                <h3 className="text-xl font-heading font-bold mb-2 text-gray-900">Phone</h3>
                <p className="text-gray-600 mb-4">+91 98765 43210</p>
                <a href="tel:+919284659587" className="text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-150">
                  Call Now
                </a>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-md text-center animate-slide-in-left animate-delay-200">
                <div className="text-5xl mb-4">💬</div>
                <h3 className="text-xl font-heading font-bold mb-2 text-gray-900">WhatsApp</h3>
                <p className="text-gray-600 mb-4">Quick responses guaranteed</p>
                <a 
                  href="https://wa.me/919284659587" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-150"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            
            <div className="bg-gradient-primary text-white rounded-2xl p-8 text-center animate-slide-up">
              <h2 className="text-3xl font-heading font-bold mb-4">Ready to Order?</h2>
              <p className="text-lg mb-6">
                Browse our collection of delicious cakes and place your order today!
              </p>
              <a href="/cakes" className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:scale-105">
                View All Cakes
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;
