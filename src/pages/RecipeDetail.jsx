import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const RecipeDetail = () => {
  const navigate = useNavigate();
  const { title } = useParams();
  const decodedTitle = decodeURIComponent(title);
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${decodedTitle}`);
        const data = await response.json();
        if (data.meals && data.meals.length > 0) {
          setRecipe(data.meals[0]);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error('Error fetching recipe:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [decodedTitle]);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading recipe...</div>;
  }

  if (error || !recipe) {
    return <div className="p-8 text-center text-red-500 font-semibold">Recipe not found.</div>;
  }

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md px-6 py-4 flex justify-between items-center z-50">
  <h1 className="text-xl font-bold text-green-600 cursor-pointer" onClick={() => navigate('/Reciepe')}>
    Comfort Bites
  </h1>

  <div className="flex items-center space-x-6 text-gray-700 font-medium">
    <span className="cursor-pointer hover:text-green-600 hover:underline" onClick={() => navigate('/Shareyourreciepe')}>❤️Liked Recipes</span>
    <span className="cursor-pointer hover:text-green-600 hover:underline" onClick={() => navigate('/Aboutus')}>About us</span>
    <span className="cursor-pointer hover:text-green-600 hover:underline" onClick={() => navigate('/Help')}>Contact us</span>

    {/* Profile Icon */}
    <img
      src="/images/profile.jpeg"
      alt="Profile"
      className="w-8 h-8 rounded-full cursor-pointer hover:ring-2 hover:ring-green-600"
      onClick={() => console.log('Profile Clicked')} // You can open a dropdown or navigate to profile
    />
  </div>
</header>

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto mt-24 px-4">
        <div className="max-w-5xl mx-auto p-6 bg-white rounded shadow flex flex-col md:flex-row gap-8">
          {/* Left Side - Image */}
          <div className="md:w-1/2 w-full">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-auto object-cover rounded"
            />
          </div>

          {/* Right Side - Text Info */}
          <div className="md:w-1/2 w-full">
            <h2 className="text-3xl font-bold mb-4">{recipe.strMeal}</h2>

            <h3 className="text-xl font-semibold mb-2">Category & Origin</h3>
            <p className="text-gray-700 mb-4">{recipe.strCategory} - {recipe.strArea}</p>

            <h3 className="text-xl font-semibold mb-2">Ingredients</h3>
            <ul className="list-disc ml-6 mb-6 text-gray-700">
              {Array.from({ length: 20 }, (_, i) => {
                const ingredient = recipe[`strIngredient${i + 1}`];
                const measure = recipe[`strMeasure${i + 1}`];
                return ingredient && ingredient.trim() !== "" ? (
                  <li key={i}>{ingredient} - {measure}</li>
                ) : null;
              })}
            </ul>

            <h3 className="text-xl font-semibold mb-2">Preparation Steps</h3>
            <p className="text-gray-700 whitespace-pre-line">{recipe.strInstructions}</p>

            {recipe.strYoutube && (
              <>
                <h3 className="text-xl font-semibold mt-6 mb-2">Watch Video</h3>
                <a
                  href={recipe.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Watch on YouTube
                </a>
              </>
            )}
            
          </div>
          
        </div>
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
    </div>
  );
};

export default RecipeDetail;
