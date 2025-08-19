import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Mainpage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/Reciepe'); 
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

export default Mainpage;
