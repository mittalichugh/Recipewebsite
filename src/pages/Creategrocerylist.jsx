import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { useNavigate } from 'react-router-dom';
const categories = [
  'Fruits / Vegetables',
  'Meat / Poultry',
  'Grains',
  'Condiments / Sauce',
  'Canned Goods',
  'Dairy / Deli',
  'Toiletries',
  'Home Supplies',
  'Other'
];
const Creategrocerylist = () => {
   const navigate = useNavigate();
  const contentRef = useRef(null);
  const handleDownload = async () => {
    const canvas = await html2canvas(contentRef.current, {
      scale: 2,
      useCORS: true,
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('grocery-list.pdf');
  };
  return (
    <div className="bg-white min-h-screen p-4">
     <header className="fixed top-0 left-0 right-0 bg-white shadow-md px-6 py-4 flex justify-between items-center z-50">
  <h1 className="text-xl font-bold text-green-600 cursor-pointer" onClick={() => navigate('/Reciepe')}>
    Comfort Bites
  </h1>
  <div className="flex items-center space-x-6 text-gray-700 font-medium">
    <span className="cursor-pointer hover:text-green-600 hover:underline" onClick={() => navigate('/Shareyourreciepe')}>❤️Liked Recipes</span>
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
      <div className="flex justify-center mb-6">
  <h2 className="text-3xl font-bold font-serif text-gray-800">Grocery List</h2>
</div>
      <div ref={contentRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-2">
        {categories.map((category, index) => (
          <div key={index} className="border border-gray-400 p-4 rounded shadow-md bg-pink-50">
            <h2 className="text-sm font-bold text-center mb-2 uppercase">{category}</h2>
            <ul>
              {Array.from({ length: 8 }).map((_, idx) => (
                <li key={idx} className="flex items-center mb-1">
                  <input type="checkbox" className="mr-2" />
                  <input
                    type="text"
                    placeholder="Item"
                    className="border-b border-gray-300 flex-1 focus:outline-none"
                  />
                </li>
              ))}
            </ul>
            <div className="flex justify-center mt-2">
              <span className="text-pink-400 text-lg">&#10084;</span>
            </div>
          </div>
        ))}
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
export default Creategrocerylist;
