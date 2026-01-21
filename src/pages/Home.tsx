import Navbar from '../components/customer/Navbar';
import Hero from '../components/customer/Hero';
import ImageSlider from '../components/customer/ImageSlider';
import Footer from '../components/customer/Footer';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <ImageSlider />
      <Footer />
    </div>
  );
};

export default Home;

