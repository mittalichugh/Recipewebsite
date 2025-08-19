import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CUISINES = [
  'All Categories', 'Malaysian', 'Indian', 'Spanish', 'Japanese', 'Croatian',
  'Turkish', 'Egyptian', 'Filipino', 'Chinese', 'Tunisian', 'American',
  'Italian', 'Canadian', 'Dutch', 'Greek', 'British', 'French'
];

const RecipeCard = ({ recipe, isLiked, onToggleLike }) => (
  <div className="bg-green-600 shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 relative">
    <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-48 object-cover" />
    <div className="p-4">
      <h3 className="text-lg  font-semibold">{recipe.strMeal}</h3>
      <div className="flex justify-between items-center text-sm  mt-2">
        <div className="flex items-center space-x-2">
          <span
  className={`cursor-pointer text-xl transition-colors duration-300 ${
    isLiked ? 'text-red-500 hover:text-red-800 hover:scale-110' : 'text-black hover:text-red-500 hover:scale-110'
  }`}
  onClick={(e) => {
    e.stopPropagation(); 
    onToggleLike(recipe);
  }}
  title={isLiked ? 'Unlike' : 'Like'}
>
  ❤️
</span>

          
        </div>
      </div>
    </div>
  </div>
);

const Reciepe = () => {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All Categories');
  const [visibleCount, setVisibleCount] = useState(8);

  const [likedRecipes, setLikedRecipes] = useState(() => {
    const saved = localStorage.getItem("likedRecipes");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleLike = (recipe) => {
    const isLiked = likedRecipes.some((r) => r.idMeal === recipe.idMeal);
    const updatedLikes = isLiked
      ? likedRecipes.filter((r) => r.idMeal !== recipe.idMeal)
      : [...likedRecipes, recipe];

    setLikedRecipes(updatedLikes);
    localStorage.setItem("likedRecipes", JSON.stringify(updatedLikes));
  };

  const fetchRecipes = async () => {
    setLoading(true);
    let url = '';
    if (search) {
      url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`;
    } else if (selectedCuisine !== 'All Categories') {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${selectedCuisine}`;
    } else {
      url = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
    }

    try {
      const res = await fetch(url);
      const data = await res.json();
      setRecipes(data.meals || []);
      setVisibleCount(8);
    } catch (err) {
      console.error('Error fetching recipes:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRecipes();
  }, [search, selectedCuisine]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-white z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <h1 className="text-2xl font-bold text-green-600 cursor-pointer" onClick={() => navigate("/Mainpage")}>Comfort Bites</h1>
            <div className="hidden md:flex items-center space-x-2 border px-2 py-1 rounded-md bg-gray-50">
              <select
                className="bg-transparent outline-none text-sm text-gray-600"
                value={selectedCuisine}
                onChange={(e) => setSelectedCuisine(e.target.value)}
              >
                {CUISINES.map(cuisine => (
                  <option key={cuisine} value={cuisine}>{cuisine}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Search for recipes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none text-sm px-2 w-48"
              />
              <button className="text-green-600 font-bold" onClick={fetchRecipes}>🔍</button>
            </div>
          </div>
          <div className="flex items-center text-gray-500 space-x-6">
             <button className=" cursor:pointer hover:text-green-600 font-medium hover:underline" onClick={() => navigate("/Shareyourreciepe")}>❤️Liked Recipes</button>
            <button className=" cursor:pointer hover:text-green-600 font-medium hover:underline" onClick={() => navigate("/Aboutus")}>About us</button>
            <button className="cursor:pointer hover:text-green-600 font-medium hover:underline" onClick={() => navigate("/Help")}>Contact us</button>
            <div className="relative group">
  <img
    src="/images/profile.jpeg"
    alt="Profile"
    className="w-8 h-8 rounded-full object-cover cursor-pointer"
  />
  <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg hidden group-hover:block z-50">
    <button
      onClick={() => {
        localStorage.clear(); 
        navigate("/Login"); 
      }}
      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
    >
      Log out
    </button>
  </div>
</div>
          </div>
        </div>
      </header>

      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <div className="relative h-auto md:h-auto rounded-2xl overflow-hidden mb-10">
          <img src="/images/bg14.jpeg" alt="Hero" className="w-full h-72 object-cover" />
          <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center px-8 text-black">
            <p className="text-orange-400 text-sm font-medium mb-1">Trending now</p>
            <h2 className="text-2xl sm:text-4xl font-bold leading-tight">Famous salad<br />with cheese</h2>
            <p className="text-sm mt-2">By John Mike</p>
          </div>
        </div>

        <div className="grid grid-cols-2  sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Liked Recipe', path: '/Shareyourreciepe' },
            { label: 'Custom meal plan', path: '/Custommealplan' },
            { label: 'Create grocery list', path: '/Creategrocerylist' },
            { label: 'Cooking Tips & Tricks', path: '/Cookingtipsandtricks' },
          ].map(({ label, path }, index) => (
            <button
              key={index}
              className="bg-black text-white font-semibold py-2 px-3 rounded-lg "
              onClick={() => navigate(path)}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-center text-xl py-10">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
            {recipes.slice(0, visibleCount).map((recipe, i) => (
              <div
                key={i}
                className="cursor-pointer"
                onClick={(e) => {
                  if (e.target.closest('span')) return; 
                  navigate(`/RecipeDetail/${encodeURIComponent(recipe.strMeal)}`);
                }}
              >
                <RecipeCard
                  recipe={recipe}
                  isLiked={likedRecipes.some((r) => r.idMeal === recipe.idMeal)}
                  onToggleLike={toggleLike}
                />
              </div>
            ))}
          </div>
        )}

        {!search && selectedCuisine === 'All Categories' && visibleCount < recipes.length && (
          <div className="flex justify-center mb-20">
            <button
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-600"
              onClick={() => setVisibleCount(prev => prev + 8)}
            >
              Load More
            </button>
          </div>
        )}

        <footer className="bg-gray-100 py-10 text-sm text-gray-600">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-black">Comfort Bites</h3>
              <p>Comfort Bites is a recipe website with a wide variety of delicious recipes...</p>
            </div>
            <div>
              <h4 className="font-bold text-black mb-2">Explore</h4>
              <ul className="space-y-1">
                <li  onClick={() => navigate("/Reciepe")}>Home</li>
                <li onClick={() => navigate("/Help")}>Contact us</li>
                <li onClick={() => navigate("/Aboutus")}>About us</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-black mb-2" onClick={() => navigate("/Help")}>Contact us</h4>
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
    </>
  );
};

export default Reciepe;