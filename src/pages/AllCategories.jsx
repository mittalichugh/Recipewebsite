import React, { useState} from 'react';
import { useNavigate } from 'react-router-dom';
const cuisines = [
  "Malaysian", "Spanish", "Japanese", "Croatian", "Turkish",
  "Egyptian", "Filipino", "Chinese", "Tunisian", "American",
  "Italian", "Canadian", "Indian", "Dutch", "Greek", "British", "French"
];
const AllCategories = () => {
  const [selectedCuisine, setSelectedCuisine] = useState(null);
  const [dishes, setDishes] = useState([]);
  const navigate = useNavigate();
  const fetchDishes = async (area) => {
    setSelectedCuisine(area);
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    const data = await response.json();
    setDishes(data.meals || []);
  };
  return (
    <div className="min-h-screen bg-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Explore by Cuisine</h1>  
      <div className="flex flex-wrap gap-3 justify-center mb-6">
        {cuisines.map((cuisine, idx) => (
          <button
            key={idx}
            onClick={() => fetchDishes(cuisine)}
            className={`px-4 py-2 rounded border ${selectedCuisine === cuisine ? "bg-green-600 text-white" : "bg-gray-100 hover:bg-green-100"}`}
          >
            {cuisine} Dish
          </button>
        ))}
      </div>
      {selectedCuisine && (
        <>
          <h2 className="text-2xl font-semibold mb-4 text-center">{selectedCuisine} Recipes</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {dishes.map((dish) => (
              <div
                key={dish.idMeal}
                onClick={() => navigate(`/recipe/${encodeURIComponent(dish.strMeal)}`)}
                className="cursor-pointer border rounded shadow hover:shadow-lg p-2">
                <img src={dish.strMealThumb} alt={dish.strMeal} className="w-full h-40 object-cover rounded" />
                <p className="text-center mt-2 font-medium">{dish.strMeal}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
export default AllCategories;
