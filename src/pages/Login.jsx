import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Login = () => {
  const navigate = useNavigate();
  const [randomMeal, setRandomMeal] = useState(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoginMode, setIsLoginMode] = useState(false); 
  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/random.php')
      .then((res) => res.json())
      .then((data) => {
        setRandomMeal(data.meals[0]);
      })
      .catch((err) => {
        console.error('Error fetching random meal:', err);
      });
  }, []);
  const handleSubmit = () => {
    if (!email || !password) {
      setError('Email and password are required');
      return;
    }
    if (!/^\d+$/.test(password)) {
      setError('Password must be numeric');
      return;
    }
    if (!isLoginMode && !fullName) {
      setError('Full name is required for account creation');
      return;
    }
    setError('');
    localStorage.setItem("user", JSON.stringify({ fullName, email }));
    navigate('/Reciepe');
  };

  return (
    <div className="min-h-screen bg-cyan-50">
      <header className="w-full fixed top-0 left-0 bg-white shadow z-50 py-3">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div
            className="text-2xl font-bold text-green-600 cursor-pointer"
            onClick={() => navigate('/Mainpage')}
          >
            Comfort Bites
          </div>
         
        </div>
      </header>
      <div className="flex items-center justify-center pt-24 p-6">
        <div className="relative w-full max-w-6xl">
          <div
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center z-0 rounded-xl"
            style={{ backgroundImage: "url('/images/images (5).jpeg')" }}
          ></div>
          <div className="relative z-10 bg-white shadow-lg rounded-xl flex flex-col md:flex-row w-[90%] max-w-5xl mx-auto my-10 overflow-hidden p-10">
            <div className="w-full md:w-1/2 pr-6">
              <h2 className="text-2xl font-bold mb-6">
                {isLoginMode ? 'Login to Your Account' : 'Create Account'}
              </h2>

              {!isLoginMode && (
                <input
                  type="text"
                  placeholder="Full Name"
                  className="mb-4 w-full px-4 py-2 border rounded"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              )}

              <input
                type="email"
                placeholder="Email"
                className="mb-4 w-full px-4 py-2 border rounded"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="text"
                placeholder="Password"
                className={`mb-2 w-full px-4 py-2 border rounded ${error ? 'border-red-500' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

              <button
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                onClick={handleSubmit}
              >
                {isLoginMode ? 'Login' : 'Create Account'}
              </button>

              <p className="mt-4 text-sm text-center text-gray-700">
                {isLoginMode ? "Don't have an account?" : 'Already have an account?'}{' '}
                <span
                  className="text-green-600 font-semibold cursor-pointer"
                  onClick={() => {
                    setIsLoginMode(!isLoginMode);
                    setError('');
                  }}
                >
                  {isLoginMode ? 'Create one' : 'Login here'}
                </span>
              </p>
            </div>
            <div className="w-full md:w-1/2 pl-6 mt-8 md:mt-0">
              <h2 className="text-2xl font-bold">Welcome to Comfort Bites</h2>
              <p className="text-xl font-bold text-green-600 mb-4">
                What you will get?
              </p>
              <ul className="text-gray-800 space-y-2 mb-6">
                <li>✔ Manage your recipes easily</li>
                <li>✔ Custom your Meal Plans</li>
                <li>✔ Create Grocery list</li>
                <li>✔ Learn new Recipes</li>
              </ul>

              {randomMeal && (
                <div className="bg-cyan-100 p-4 rounded shadow-md">
                  <h3 className="text-lg font-semibold mb-2 text-cyan-800">
                    Featured Recipe: {randomMeal.strMeal}
                  </h3>
                  <img
                    src={randomMeal.strMealThumb}
                    alt={randomMeal.strMeal}
                    className="w-full h-40 object-cover rounded mb-2"
                  />
                  <p className="text-sm text-gray-700">
                    Category: {randomMeal.strCategory} | Area: {randomMeal.strArea}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Login;
