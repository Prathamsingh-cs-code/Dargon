import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { login } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      alert("Please fill all fields");
      return;
    }
    // Mock authentication
    login(email, isLogin ? 'User' : name);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-md">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {isLogin ? 'Sign in to Dragon' : 'Create Account'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-dragon-600 hover:text-dragon-500">
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            {!isLogin && (
              <div>
                <label className="sr-only">Full Name</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 focus:z-10 sm:text-sm" placeholder="Full Name" />
              </div>
            )}
            <div>
              <label className="sr-only">Email address</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={`appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 focus:z-10 sm:text-sm ${isLogin ? 'rounded-t-md' : ''}`} placeholder="Email address" />
            </div>
            <div>
              <label className="sr-only">Password</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-dragon-500 focus:border-dragon-500 focus:z-10 sm:text-sm" placeholder="Password" />
            </div>
          </div>

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-dragon-600 hover:bg-dragon-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dragon-500">
              {isLogin ? 'Sign in' : 'Sign up'}
            </button>
          </div>
          
          <div className="text-center text-xs text-gray-400 mt-4">
             Hint: Use 'admin@dragon.com' to unlock Admin Dashboard.
          </div>
        </form>
      </div>
    </div>
  );
};

export default Auth;