import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { generateProductDescription } from '../services/geminiService';
import { Sparkles, Trash2, Plus } from 'lucide-react';

const Admin: React.FC = () => {
  const { products, addProduct, deleteProduct, user } = useStore();
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'Running',
    image: 'https://picsum.photos/400/400',
    description: '',
    keywords: '' // For AI generation
  });
  const [isGenerating, setIsGenerating] = useState(false);

  if (!user?.isAdmin) {
    return <div className="p-10 text-center">Access Denied. Admin only.</div>;
  }

  const handleGenerateDescription = async () => {
    if (!newProduct.name || !newProduct.keywords) {
      alert("Please enter a name and keywords to generate a description.");
      return;
    }
    setIsGenerating(true);
    try {
      const description = await generateProductDescription(newProduct.name, newProduct.keywords);
      setNewProduct(prev => ({ ...prev, description }));
    } catch (e) {
      alert("AI Generation failed. Check API configuration.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;

    addProduct({
      id: Date.now().toString(),
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      image: newProduct.image,
      description: newProduct.description,
      sizes: [7, 8, 9, 10, 11],
      featured: false
    });
    // Reset
    setNewProduct({ name: '', price: '', category: 'Running', image: 'https://picsum.photos/400/400', description: '', keywords: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      {/* Add Product Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-12 border-l-4 border-dragon-500">
        <h2 className="text-xl font-bold mb-6 flex items-center">Add New Sneaker</h2>
        <form onSubmit={handleAddProduct} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Product Name</label>
              <input type="text" required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-dragon-500 focus:border-dragon-500" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700">Price</label>
              <input type="number" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-dragon-500 focus:border-dragon-500" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-dragon-500 focus:border-dragon-500">
                <option>Running</option>
                <option>Casual</option>
                <option>Basketball</option>
                <option>Training</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Image URL</label>
              <input type="text" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-dragon-500 focus:border-dragon-500" />
            </div>
          </div>
          
          {/* AI Section */}
          <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
            <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center">
              <Sparkles className="h-4 w-4 text-purple-600 mr-2" /> AI Description Generator
            </h3>
            <div className="flex gap-4 mb-2">
              <input 
                type="text" 
                placeholder="Keywords (e.g., speed, red, aggressive)" 
                value={newProduct.keywords}
                onChange={e => setNewProduct({...newProduct, keywords: e.target.value})}
                className="flex-1 border border-gray-300 rounded-md shadow-sm p-2 text-sm"
              />
              <button 
                type="button" 
                onClick={handleGenerateDescription}
                disabled={isGenerating}
                className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-700 flex items-center disabled:opacity-50"
              >
                {isGenerating ? 'Thinking...' : 'Generate'}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea required rows={3} value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-dragon-500 focus:border-dragon-500" />
          </div>

          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-dragon-600 hover:bg-dragon-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dragon-500">
            <Plus className="h-5 w-5 mr-2" /> Add Product
          </button>
        </form>
      </div>

      {/* Product List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Current Inventory</h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {products.map(product => (
            <li key={product.id} className="px-4 py-4 sm:px-6 flex items-center justify-between hover:bg-gray-50">
              <div className="flex items-center">
                <img className="h-10 w-10 rounded-full object-cover mr-4" src={product.image} alt="" />
                <div>
                  <p className="text-sm font-medium text-dragon-600 truncate">{product.name}</p>
                  <p className="text-sm text-gray-500">${product.price}</p>
                </div>
              </div>
              <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:text-red-900">
                <Trash2 className="h-5 w-5" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Admin;