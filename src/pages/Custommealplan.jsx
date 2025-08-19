import React, { useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { useNavigate } from 'react-router-dom';
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
const Custommealplan = () => {
  const navigate = useNavigate();
  const inputRefs = useRef([]);
  const fullPageRef = useRef(null); 
  const handleDownload = async () => {
    const canvas = await html2canvas(fullPageRef.current, {
      scale: 2, 
      useCORS: true,
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('weekly-meal-plan.pdf');
  };
  return (
    <div ref={fullPageRef} className="p-6 max-w-full mx-auto bg-white">  
      <div className="flex justify-between items-center mb-6 border-b pb-2">
        <h1 className="text-2xl font-bold text-green-600" onClick={() => navigate('/Mainpage')}>Comfort Bites</h1>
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
      </div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-center w-full">Custom Meal Plan</h2>
      </div>
      <div className="overflow-auto">
        <div className="border border-cyan-50 rounded-lg shadow">
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className=""></th>
                {meals.map((meal) => (
                  <th
                    key={meal}
                    className="border px-4 py-2 bg-gray-100 text-lg font-semibold"
                  >
                    {meal}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map((day, dayIndex) => (
                <tr
                  key={day}
                  className={
                    dayIndex === 0
                      ? 'bg-pink-50'
                      : dayIndex === 1
                      ? 'bg-yellow-100'
                      : dayIndex === 2
                      ? 'bg-blue-100'
                      : dayIndex === 3
                      ? 'bg-red-100'
                      : dayIndex === 4
                      ? 'bg-gray-100'
                      : dayIndex === 5
                      ? 'bg-green-100'
                      : 'bg-white'
                  }
                >
                  <td className="border px-4 py-2 font-semibold bg-gray-100">
                    {day}
                  </td>
                  {meals.map((meal, mealIndex) => (
                    <td key={meal} className="border px-2 py-2">
                      <textarea
                        ref={(el) => {
                          if (!inputRefs.current[dayIndex])
                            inputRefs.current[dayIndex] = [];
                          inputRefs.current[dayIndex][mealIndex] = el;
                        }}
                        rows={3}
                        className="w-full resize-none border-none outline-none"
                      ></textarea>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          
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
  );
};
export default Custommealplan;
