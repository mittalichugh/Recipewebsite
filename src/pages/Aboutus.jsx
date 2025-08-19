import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const AboutUs = () => {
  const [categoriesCount, setCategoriesCount] = useState(0);
  const [areas, setAreas] = useState([]);
  const [randomMeal, setRandomMeal] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((res) => res.json())
      .then((data) => setCategoriesCount(data.categories.length));
    fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list")
      .then((res) => res.json())
      .then((data) => setAreas(data.meals.map((item) => item.strArea)));
    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
      .then((res) => res.json())
      .then((data) => setRandomMeal(data.meals[0]));
  }, []);
  return (
    <div className="bg-white min-h-screen font-[Georgia,serif]">
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md px-6 py-4 flex justify-between items-center z-50">
        <h1
          className="text-xl font-bold text-green-600 cursor-pointer"
          onClick={() => navigate('/Reciepe')}
        >
          Comfort Bites
        </h1>
        <div className="flex items-center space-x-6">
          <button
            className="hover:text-green-600 font-medium hover:underline"
            onClick={() => navigate("/Reciepe")}
          >
            Home
          </button>
          <button
            className=" cursor:pointer hover:text-green-600 font-medium hover:underline"
            onClick={() => navigate("/Aboutus")}
          >
            About us
          </button>
          <button
            className="cursor:pointer hover:text-green-600 font-medium hover:underline"
            onClick={() => navigate("/Help")}
          >
            Contact us
          </button>
          <div className="relative group">
            <img
              src="/images/profile.jpeg"
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover cursor-pointer"
            />
          </div>
        </div>
      </header>
      <main className="pt-24 px-4 flex flex-col items-center">
        <div className="max-w-4xl w-full  text-center p-6 space-y-8 ">
          <h2 className="text-4xl font-light">
         <span className="font-bold italic">Comfort Bites</span>
          </h2>
          <p className="text-lg text-[#4e4039]">
            Discover recipes from over <strong>{areas.length}</strong> world cuisines. We currently feature <strong>{categoriesCount}</strong> delicious recipe categories powered by TheMealDB!
          </p>
          <div className="space-y-6 text-[#4e4039] text-lg leading-7 text-left">
            <div>
              <h3 className="font-bold text-xl mb-1">🌍 Global Reach</h3>
              <p>We showcase recipes from countries like {areas.slice(0, 5).join(', ')}... and many more!</p>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-1">🎯 Our Goal</h3>
              <p>To make global cooking easy, fun, and inspiring — for beginners and foodies alike!</p>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-1">🍳 Powered by TheMealDB</h3>
              <p>
                We use the open-source <a className="text-green-700 underline" href="https://www.themealdb.com/api.php" target="_blank" rel="noreferrer">TheMealDB API</a> to serve you fresh meals with images, ingredients, and instructions.
              </p>
            </div>
          </div>
          {randomMeal && (
            <div className=" p-4 rounded-lg shadow text-center mt-6 bg-white">
              <h4 className="text-xl font-bold mb-2">Featured Random Recipe</h4>
              <img
                src={randomMeal.strMealThumb}
                alt={randomMeal.strMeal}
                className="w-64 mx-auto rounded mb-2"
              />
              <p className="text-lg">{randomMeal.strMeal}</p>
            </div>
          )}
        </div>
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
  );
};
export default AboutUs;
