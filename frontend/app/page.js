import Hero from '@/components/home/Hero';
import DistrictSelection from '@/components/home/DistrictSelection';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <DistrictSelection />
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-8">Welcome to ParkPass</h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-600 mb-6">
              Discover and book tickets to the most beautiful parks in your area. 
              ParkPass makes it easy to plan your outdoor adventures with just a few clicks.
            </p>
            <p className="text-lg text-gray-600">
              Select your district, choose a park, and book your tickets online. 
              It's that simple!
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <div className="card-body text-center">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">1</div>
                <h3 className="text-xl font-bold mb-2">Select Your District</h3>
                <p className="text-gray-600">Choose your district from the dropdown menu to see available parks in your area.</p>
              </div>
            </div>
            <div className="card">
              <div className="card-body text-center">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">2</div>
                <h3 className="text-xl font-bold mb-2">Book Your Tickets</h3>
                <p className="text-gray-600">Select the number of adults and children, and proceed to payment.</p>
              </div>
            </div>
            <div className="card">
              <div className="card-body text-center">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">3</div>
                <h3 className="text-xl font-bold mb-2">Enjoy Your Visit</h3>
                <p className="text-gray-600">Download or print your tickets and present them at the park entrance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}