import React, { useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { useNavigate } from 'react-router-dom';
const CookingTipsPage = () => {
  const navigate = useNavigate();
  const tipsRef = useRef(null);
  const handleDownload = async () => {
    const canvas = await html2canvas(tipsRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'pt', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('cooking-tips.pdf');
  };
  return (
    <div className="bg-white min-h-screen font-[Georgia,serif]"> 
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
      onClick={() => console.log('Profile Clicked')} // You can open a dropdown or navigate to profile
    />
  </div>
</header>
      <div className="pt-24 px-4 flex flex-col items-center">
        <div ref={tipsRef} className="max-w-2xl w-full  text-center p-6 space-y-8">
          <h1 className="text-4xl font-light">
            Tips for <br />
            <span className="font-bold italic">cooking at home</span>
          </h1>
          <div className="space-y-6 text-[#4e4039] text-lg leading-7">
            <div>
              <h2 className="font-bold text-xl mb-1">Start simple</h2>
              <p>Look up easy recipes, buy veggies and fruit pre-chopped, make what you know how to make. It doesn’t have to be complicated!</p>
            </div>
            <div>
              <h2 className="font-bold text-xl mb-1">Learn what you like</h2>
              <p>There’s no need to be extravagant. Some of the healthiest meals are simple. Don’t force yourself to eat what you hate.</p>
            </div>
            <div>
              <h2 className="font-bold text-xl mb-1">Make it your space</h2>
              <p>If you plan on being in the kitchen more, do something to make it your own. A candle, flowers, decor. Whatever you love!</p>
            </div>
            <div>
              <h2 className="font-bold text-xl mb-1">Plan it out</h2>
              <p>Meal prepping is still underrated. Plan ahead and stick to it so you aren’t scrambling trying to come up with something last minute.</p>
            </div>
          </div>
          <div className="flex justify-center mt-8 space-x-6">
            <img src="/images/utensils3.jpg" alt="utensils" className="w-40 h-auto" />
          </div>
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
export default CookingTipsPage;
