import React from "react";
import { useNavigate } from "react-router-dom";
const Help = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white min-h-screen font-[Georgia,serif]">
     <header className="fixed top-0 left-0 right-0 bg-white shadow-md px-6 py-4 flex justify-between items-center z-50">
  <h1 className="text-xl font-bold text-green-600 cursor-pointer" onClick={() => navigate('/Mainpage')}>
    Comfort Bites
  </h1>

  <div className="flex items-center space-x-6 text-gray-700 font-medium">
    <span className="cursor-pointer hover:text-green-600 hover:underline" onClick={() => navigate('/Reciepe')}>Home</span>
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

      <main className="pt-24 px-4 flex justify-center">
        <div className="max-w-2xl w-full  rounded-lg p-8">
          <h2 className="text-4xl font-light mb-6 text-center">
            Get in <span className="italic font-bold">Touch</span>
          </h2>

          <form className="space-y-6">
            <div>
              <label className="block font-semibold mb-1">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Type your message..."
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <button
              type="button"
              onClick={() => alert("Message submitted!")}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
            >
              Send Message
            </button>
          </form>
          <div className="mt-8 text-center text-gray-600 text-sm">
            <p>Email: support@comfortbites.com</p>
            <p>Phone: +91-1122334455</p>
            <p>Follow us on Instagram: <a href="https://instagram.com" className="text-green-700 underline" target="_blank" rel="noreferrer">@comfortbites</a></p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Help;
