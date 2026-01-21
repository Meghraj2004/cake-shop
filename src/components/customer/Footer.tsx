const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-12">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        <div>
          <h3 className="brand-name text-2xl mb-2">Sulakshimicakewale</h3>
          <p className="text-gray-300">Fresh homemade cakes in just 1 hour!</p>
        </div>
        
        <div>
          <h4 className="text-lg font-heading font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="/" className="text-gray-300 hover:text-primary-400 transition-colors duration-150">Home</a></li>
            <li><a href="/cakes" className="text-gray-300 hover:text-primary-400 transition-colors duration-150">Cakes</a></li>
            <li><a href="/about" className="text-gray-300 hover:text-primary-400 transition-colors duration-150">About</a></li>
            <li><a href="/contact" className="text-gray-300 hover:text-primary-400 transition-colors duration-150">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-heading font-bold mb-4">Contact</h4>
          <p className="text-gray-300 mb-2">Email: info@sulakshimicakewale.com</p>
          <p className="text-gray-300">Phone: +91 </p>
        </div>
      </div>
      
      <div className="border-t border-gray-700 mt-8 pt-8">
        <div className="container px-6">
          <p className="text-center text-gray-400">&copy; {currentYear} Sulakshimicakewale. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

