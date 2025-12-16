import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Star, Truck, ShieldCheck, ShoppingBag } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  const product = products.find(p => p.id === id);

  if (!product) {
    return <div className="text-center py-20">Product not found.</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    addToCart(product, selectedSize);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse">
          <div className="w-full aspect-w-1 aspect-h-1 rounded-lg overflow-hidden bg-gray-100">
            <img src={product.image} alt={product.name} className="w-full h-full object-center object-cover" />
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{product.name}</h1>
          <div className="mt-3">
            <h2 className="sr-only">Product information</h2>
            <p className="text-3xl text-gray-900">${product.price.toFixed(2)}</p>
          </div>

          <div className="mt-3">
            <div className="flex items-center">
              <div className="flex text-yellow-400">
                {[0, 1, 2, 3, 4].map((rating) => (
                  <Star key={rating} className="h-5 w-5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="sr-only">5 out of 5 stars</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="sr-only">Description</h3>
            <p className="text-base text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-medium text-gray-900">Size</h3>
              <a href="#" className="text-sm font-medium text-dragon-600 hover:text-dragon-500">Size guide</a>
            </div>

            <div className="grid grid-cols-4 gap-4 sm:grid-cols-6 mt-4">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`
                    group relative border rounded-md py-3 px-4 flex items-center justify-center text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none
                    ${selectedSize === size ? 'ring-2 ring-dragon-500 border-transparent bg-dragon-50 text-dragon-700' : 'border-gray-300 text-gray-900 bg-white'}
                  `}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 flex sm:flex-col1">
            <button
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center rounded-md border border-transparent bg-dragon-600 px-8 py-4 text-base font-medium text-white hover:bg-dragon-700 focus:outline-none focus:ring-2 focus:ring-dragon-500 focus:ring-offset-2"
            >
              <ShoppingBag className="mr-2 h-5 w-5" /> Add to Cart
            </button>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-8">
             <div className="flex items-center text-sm text-gray-500 space-x-6">
               <div className="flex items-center"><Truck className="h-5 w-5 mr-2 text-gray-400"/> Free Shipping</div>
               <div className="flex items-center"><ShieldCheck className="h-5 w-5 mr-2 text-gray-400"/> 2 Year Warranty</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;