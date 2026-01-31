import { Plane, Hotel, Map, MapPin, Calendar, Star, Search } from 'lucide-react';
import samarkandImage from '../images/samarkand.jpg';
import maldivesImage from '../images/maldives.jpg';
import parisImage from '../images/paris.webp';
import cappadociaImage from '../images/cappadocia.jpg';
import hotelImage from '../images/hotel.jpg';
import flightImage from '../images/flight.jpg';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Map className="h-8 w-8 text-emerald-600" />
              <span className="text-2xl font-bold text-gray-900">sayohatchi.uz</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#packages" className="text-gray-700 hover:text-emerald-600 transition">Travel Packages</a>
              <a href="#hotels" className="text-gray-700 hover:text-emerald-600 transition">Hotels</a>
              <a href="#flights" className="text-gray-700 hover:text-emerald-600 transition">Flights</a>
              <a href="#about" className="text-gray-700 hover:text-emerald-600 transition">About</a>
            </div>
            <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      <section
        className="relative h-[600px] bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=1600")'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Discover Your Next Adventure
            </h1>
            <p className="text-xl mb-8 text-emerald-50">
              Book unforgettable travel packages, hotels, and flights to destinations worldwide. Your journey begins here.
            </p>
            <div className="bg-white rounded-lg shadow-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-gray-700 text-sm font-semibold mb-2">Destination</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Where to?"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-900"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 text-sm font-semibold mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-900"
                    />
                  </div>
                </div>
                <div className="flex items-end md:col-span-1">
                  <button className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center space-x-2">
                    <Search className="h-5 w-5" />
                    <span>Search</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Travel Packages</h2>
            <p className="text-xl text-gray-600">Curated experiences for every type of traveler</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: 'Samarkand Heritage',
                days: '5 Days',
                price: '$599',
                imageUrl: samarkandImage,
                rating: 4.9
              },
              {
                title: 'Maldives Escape',
                days: '7 Days',
                price: '$1,899',
                imageUrl: maldivesImage,
                rating: 4.8
              },
              {
                title: 'Paris City Lights',
                days: '3 Days',
                price: '$899',
                imageUrl: parisImage,
                rating: 4.7
              },
              {
                title: 'Cappadocia',
                days: '8 Days',
                price: '$1,299',
                imageUrl: cappadociaImage,
                rating: 5.0
              }
            ].map((pkg, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
                <div
                  className="relative h-48 bg-cover bg-center flex items-center justify-center"
                  style={{ backgroundImage: `url("${pkg.imageUrl}")` }}
                >
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-emerald-600">{pkg.days}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-semibold text-gray-700">{pkg.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
                  <p className="text-gray-600 mb-4">Explore historic sites, local cuisine, and cultural treasures</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-500">From</span>
                      <p className="text-2xl font-bold text-emerald-600">{pkg.price}</p>
                    </div>
                    <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hotels" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Hotel className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Premium Hotel Bookings</h2>
            <p className="text-xl text-gray-600">Stay in comfort at the best hotels worldwide</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div
              className="relative h-96 rounded-2xl shadow-2xl bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url("${hotelImage}")` }}
            >
              <div className="absolute inset-0 rounded-2xl bg-black/20"></div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Find Your Perfect Stay</h3>
              <ul className="space-y-4">
                {[
                  'Over 500,000 hotels worldwide',
                  'Best price guarantee',
                  'Flexible cancellation options',
                  '24/7 customer support',
                  'Exclusive member deals'
                ].map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="bg-emerald-100 rounded-full p-1">
                      <Star className="h-5 w-5 text-emerald-600" />
                    </div>
                    <span className="text-lg text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-8 bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition text-lg font-semibold">
                Browse Hotels
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="flights" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Plane className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Flight Bookings Made Easy</h2>
            <p className="text-xl text-gray-600">Compare and book flights from hundreds of airlines</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Fly Smart, Fly Affordable</h3>
              <ul className="space-y-4">
                {[
                  'Compare prices from 60+ airlines',
                  'Instant booking confirmation',
                  'Flexible date search',
                  'Mobile boarding passes',
                  'Earn rewards on every booking'
                ].map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="bg-emerald-100 rounded-full p-1">
                      <Plane className="h-5 w-5 text-emerald-600" />
                    </div>
                    <span className="text-lg text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-8 bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition text-lg font-semibold">
                Search Flights
              </button>
            </div>
            <div
              className="relative h-96 rounded-2xl shadow-2xl bg-cover bg-center flex items-center justify-center order-1 md:order-2"
              style={{ backgroundImage: `url("${flightImage}")` }}
            >
              <div className="absolute inset-0 rounded-2xl bg-black/20"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers who trust sayohat.uz for their adventures
          </p>
          <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition text-lg font-bold shadow-lg">
            Get Started Today
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Map className="h-8 w-8 text-emerald-400" />
                <span className="text-xl font-bold">sayohatchi.uz</span>
              </div>
              <p className="text-gray-400">Your trusted travel companion for unforgettable experiences.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-emerald-400 transition">About Us</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-emerald-400 transition">Help Center</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: iamhalimov@gmail.com</li>
                <li>Phone: +998 71 123 4567</li>
                <li>Tashkent, Uzbekistan</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              © <span>SAYOHATCHI</span> is owned by{' '}
              <a
                href="https://linktr.ee/killashaw8"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white hover:underline transition"
              >
                RAHIMJON HALIMOV
              </a>
              .
            </p>
            <p>&copy; 2026 sayohatchi.uz. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
