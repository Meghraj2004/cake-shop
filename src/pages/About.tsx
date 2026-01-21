import Navbar from '../components/customer/Navbar';
import Footer from '../components/customer/Footer';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 py-16 bg-gray-50">
        <div className="container px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-heading font-bold mb-4">
              About <span className="text-gradient brand-name">Sulakshicakewale</span>
            </h1>
          </div>
          
          <div className="space-y-12">
            <div className="animate-slide-up bg-white rounded-2xl p-8 shadow-md">
              <h2 className="text-3xl font-heading font-bold mb-4 text-gray-900">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Welcome to Sulakshicakewale, where passion meets perfection! We are a home-based 
                cake business dedicated to creating delicious, custom-made cakes for every celebration.
              </p>
              <p className="text-gray-600 leading-relaxed">
                What makes us special? We can create your dream cake in just 1 hour! Whether it's 
                a birthday, wedding, anniversary, or any special occasion, we bring magic to your 
                celebrations with our freshly baked, homemade cakes.
              </p>
            </div>
            
            <div className="animate-slide-up animate-delay-100 bg-white rounded-2xl p-8 shadow-md">
              <h2 className="text-3xl font-heading font-bold mb-6 text-gray-900">Why Choose Us?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6 text-center">
                  <div className="text-6xl mb-3">⚡</div>
                  <h3 className="text-xl font-heading font-bold mb-2 text-gray-900">Quick Turnaround</h3>
                  <p className="text-gray-600">Fresh cakes ready in just 1 hour</p>
                </div>
                <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6 text-center">
                  <div className="text-6xl mb-3">🎨</div>
                  <h3 className="text-xl font-heading font-bold mb-2 text-gray-900">Custom Designs</h3>
                  <p className="text-gray-600">Personalized cakes for your special moments</p>
                </div>
                <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6 text-center">
                  <div className="text-6xl mb-3">🏠</div>
                  <h3 className="text-xl font-heading font-bold mb-2 text-gray-900">Homemade Quality</h3>
                  <p className="text-gray-600">Made with love in our home kitchen</p>
                </div>
                <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6 text-center">
                  <div className="text-6xl mb-3">✨</div>
                  <h3 className="text-xl font-heading font-bold mb-2 text-gray-900">Premium Ingredients</h3>
                  <p className="text-gray-600">Only the finest ingredients for the best taste</p>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-up animate-delay-200 bg-white rounded-2xl p-8 shadow-md">
              <h2 className="text-3xl font-heading font-bold mb-4 text-gray-900">Our Commitment</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We believe that every celebration deserves a perfect cake. That's why we put our 
                heart and soul into every creation, ensuring that each cake is not just delicious, 
                but also a work of art.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From classic flavors to innovative designs, we're here to make your celebrations 
                sweeter and more memorable.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;
