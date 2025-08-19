import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Login from "./pages/Login";
import Mainpage from "./pages/Mainpage";
import Reciepe from "./pages/Reciepe";
import RecipeDetail from "./pages/RecipeDetail";
import Shareyourreciepe from "./pages/Shareyourreciepe";
import Cookingtipsandtricks from "./pages/Cookingtipsandtricks";
import Creategrocerylist from "./pages/Creategrocerylist";
import Custommealplan from "./pages/Custommealplan";
import AllCategories from './pages/AllCategories';
import Aboutus from './pages/Aboutus';
import Help from './pages/Help';
const SplashScreen = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/Login');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <div className="h-screen bg-green-600 flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-Black text-6xl font-extrabold mb-3 tracking-widest drop-shadow-lg">
        Comfort Bites
      </h1>
      <p className="text-white text-2xl font-medium tracking-wide italic">
        The healthiest way to start your day
      </p>
    </div>
  );
};
const AppWrapper = () => {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
};
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Mainpage" element={<Mainpage />} />
      <Route path="/Reciepe" element={<Reciepe />} />
      <Route path="/RecipeDetail/:title" element={<RecipeDetail />} />
      <Route path="/Shareyourreciepe" element={<Shareyourreciepe />} />
      <Route path="/Cookingtipsandtricks" element={<Cookingtipsandtricks />} />
      <Route path="/Creategrocerylist" element={<Creategrocerylist />} />
      <Route path="/Custommealplan" element={<Custommealplan />} />
      <Route path="/all-categories" element={<AllCategories />} />
      <Route path="/Aboutus" element={<Aboutus />} />
      <Route path="/Help" element={<Help />} />
    </Routes>
  );
};

export default AppWrapper;
