import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Home: React.FC = () => {
  const { products } = useStore();
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556906781-9a412961d289?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-start justify-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Unleash Your <span className="text-dragon-500">Inner Fire</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
            Engineered for performance, designed for the streets. Dragon Sneakers brings you the ultimate fusion of style and agility.
          </p>
          <Link to="/shop" className="bg-dragon-600 hover:bg-dragon-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 flex items-center">
            Shop Collection <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Born from Passion</h2>
          <p className="max-w-3xl mx-auto text-gray-600 text-lg">
            Dragon wasn't just built; it was forged. We believe that every step you take should be a statement. 
            Whether you're tearing up the track or navigating the urban jungle, our footwear provides the grip, 
            support, and aesthetic you need to stand out.
          </p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Trending Now</h2>
            <Link to="/shop" className="text-dragon-600 font-semibold hover:text-dragon-700 flex items-center">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200 xl:aspect-w-7 xl:aspect-h-8">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-lg font-medium text-gray-900">${product.price.toFixed(2)}</p>
                    <div className="flex text-yellow-400">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-gray-400 text-xs ml-1">(4.8)</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-dragon-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join the Dragon Clan</h2>
          <p className="mb-8 text-dragon-100">Subscribe for exclusive drops, early access, and member-only rewards.</p>
          <div className="max-w-md mx-auto flex">
            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none" />
            <button className="bg-dragon-600 hover:bg-dragon-500 px-6 py-3 rounded-r-lg font-bold transition">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;