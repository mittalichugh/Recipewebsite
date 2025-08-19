import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Shareyourreciepe = () => {
  const [liked, setLiked] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const stored = localStorage.getItem("likedRecipes");
    if (stored) {
      setLiked(JSON.parse(stored));
    }
  }, []);
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md px-6 py-4 flex justify-between items-center z-50">
        <h1
          className="text-xl font-bold text-green-600 cursor-pointer"
          onClick={() => navigate('/Reciepe')}
        >
          Comfort Bites
        </h1>
        <div className="flex items-center space-x-6 text-gray-700 font-medium">
          <span className="cursor-pointer hover:text-green-600 hover:underline" onClick={() => navigate('/Aboutus')}>About us</span>
          <span className="cursor-pointer hover:text-green-600 hover:underline" onClick={() => navigate('/Help')}>Contact us</span>
          <img
            src="/images/profile.jpeg"
            alt="Profile"
            className="w-8 h-8 rounded-full cursor-pointer hover:ring-2 hover:ring-green-600"
            onClick={() => console.log('Profile Clicked')}
          />
        </div>
      </header>
      <main className="flex-grow pt-24 px-5 max-w-6xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-center mb-8">❤️ Liked Recipes</h1>
        {liked.length === 0 ? (
          <p className="text-center text-gray-500">You haven't liked any recipes yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {liked.map((recipe) => (
              <div key={recipe.idMeal} className="bg-white shadow rounded-lg overflow-hidden">
                <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h2 className="text-lg font-semibold">{recipe.strMeal}</h2>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <footer className="bg-gray-100 py-10 text-sm text-gray-600">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-2 text-black">Comfort Bites</h3>
            <p>Comfort Bites is a recipe website with a wide variety of delicious recipes...</p>
          </div>
          <div>
            <h4 className="font-bold text-black mb-2">Explore</h4>
            <ul className="space-y-1">
              <li className="cursor-pointer" onClick={() => navigate("/Reciepe")}>Home</li>
              <li className="cursor-pointer" onClick={() => navigate("/Help")}>Contact us</li>
              <li className="cursor-pointer" onClick={() => navigate("/Aboutus")}>About us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-black mb-2 cursor-pointer" onClick={() => navigate("/Help")}>Contact us</h4>
             <p>Email: support@comfortbites.com</p>
            <p>Phone: +91-1122334455</p>
            <p>Follow us on Instagram: <a href="https://instagram.com" className="text-green-700 underline" target="_blank" rel="noreferrer">@comfortbites</a></p>
          </div>
          <div>
            <h4 className="font-bold text-black mb-2">Subscribe</h4>
            <div className="flex items-center space-x-2">
              <input type="email" placeholder="Your Email" className="px-3 py-2 border rounded w-full" />
              <button className="bg-green-600 text-white px-3 py-2 rounded" onClick={() => navigate("/Mainpage")}>Subscribe</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Shareyourreciepe;
