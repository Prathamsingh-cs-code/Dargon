import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Loader } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cart, placeOrder, user } = useStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: user?.name.split(' ')[0] || '',
    lastName: user?.name.split(' ')[1] || '',
    email: user?.email || '',
    address: '',
    city: '',
    zip: '',
    card: '',
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const total = subtotal + (subtotal > 100 ? 0 : 15);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderPayload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      zip: formData.zip,
      items: cart.map(item => ({
        productName: item.name,
        size: item.selectedSize,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: total
    };

    try {
      await fetch('https://script.google.com/macros/s/AKfycbxNUzdneBXrwSUGCHwgF3GewU80rfi9KK9MwewHwjies4SURwvsQPYOuhgUUrbNBJfi/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify(orderPayload)
      });
    } catch (error) {
      console.error('Failed to submit order to script', error);
      // We continue anyway to ensure the user experience isn't broken by a tracking script failure
    }

    placeOrder();
    setIsSuccess(true);
    setIsSubmitting(false);
    
    // Redirect after 3 seconds
    setTimeout(() => navigate('/'), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 mb-6">Thank you for joining the Dragon clan. Your gear is on the way.</p>
          <p className="text-sm text-gray-400">Redirecting to home...</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
        {/* Checkout Form */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-6">Contact Information</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">First name</label>
              <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Last name</label>
              <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 sm:text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Email address</label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 sm:text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <input required type="text" name="address" value={formData.address} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 sm:text-sm" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700">City</label>
              <input required type="text" name="city" value={formData.city} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">ZIP / Postal code</label>
              <input required type="text" name="zip" value={formData.zip} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 sm:text-sm" />
            </div>
            
            <div className="sm:col-span-2 mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Details</h3>
              <label className="block text-sm font-medium text-gray-700">Card Number (Mock)</label>
              <input required type="text" name="card" placeholder="0000 0000 0000 0000" onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 sm:text-sm" />
            </div>

            <div className="sm:col-span-2 mt-6">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full bg-dragon-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-dragon-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dragon-500 flex justify-center items-center ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    <Loader className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                    Processing...
                  </>
                ) : (
                  `Confirm Order ($${total.toFixed(2)})`
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Order Preview */}
        <div className="mt-10 lg:mt-0">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <ul className="divide-y divide-gray-200">
              {cart.map((item) => (
                <li key={item.cartId} className="flex py-6 px-4 sm:px-6">
                  <div className="flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-md object-center object-cover" />
                  </div>
                  <div className="ml-6 flex-1 flex flex-col">
                    <div className="flex">
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-medium text-gray-700 hover:text-gray-800">{item.name}</h4>
                        <p className="text-sm text-gray-500">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex-1 flex items-end justify-between pt-2">
                      <p className="text-sm font-medium text-gray-900">${item.price}</p>
                      <p className="text-sm text-gray-500">Qty {item.quantity}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="border-t border-gray-200 py-6 px-4 sm:px-6 space-y-4">
               <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">Subtotal</dt>
                <dd className="text-sm font-medium text-gray-900">${subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">Shipping</dt>
                <dd className="text-sm font-medium text-gray-900">{total > subtotal ? '$15.00' : 'Free'}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <dt className="text-base font-bold text-gray-900">Total</dt>
                <dd className="text-base font-bold text-gray-900">${total.toFixed(2)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;