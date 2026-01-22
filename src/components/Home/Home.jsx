import React, { useEffect, useState } from 'react';
import Profile from '../../assets/profile.png';
import { useNavigate } from "react-router-dom";


function Home() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);


  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full bg-gradient-to-br from-pink-50 via-purple-50 to-white overflow-hidden">

      <div className="relative z-10 flex flex-col w-full px-6 lg:px-28 py-6 lg:py-16">

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT — Text Card */}
          <div
            className={`bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-2xl transform transition-all duration-1000 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-5xl lg:text-7xl text-blue-900 font-bold tracking-tight">
              Arudhi Bohora
            </h1>

            <h2 className="mt-4 text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-slate-600 to-slate-800 bg-clip-text text-transparent">
              Hey there!
            </h2>

            <p className="mt-6 text-gray-700 leading-relaxed text-base lg:text-lg">
              Welcome to my portfolio. I’m always seeking exciting opportunities
              to grow, create, and push the boundaries of what’s possible in the
              digital world.
            </p>

         <button
  onClick={() => 
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
     })
  }
  className="mt-8 px-7 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium shadow-lg hover:scale-105 transition"
>
  View My Work
</button>

          </div>

          {/* RIGHT — Image Card */}
          <div className="relative flex justify-center">
            {/* glow */}
            <div className="absolute -inset-6 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full blur-2xl opacity-30"></div>

            {/* image */}
            <div
              className={`relative p-1 rounded-full bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 shadow-2xl transform transition-all duration-1000 ${
                loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
            >
              <img
                src={Profile}
                alt="Profile"
                className="w-72 h-72 lg:w-80 lg:h-80 rounded-full object-cover bg-white hover:scale-105 transition"
              />
            </div>
          </div>
        </div>

        {/* Bottom Info Rectangle */}
        <div
          className={`mt-28 max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-10 transform transition-all duration-1000 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-center text-gray-700 text-base lg:text-lg leading-relaxed">
            Software developer with an engineering background and experience in
            project support, documentation, data management, and analysis. Eager
            to contribute in multicultural environments with practical skills in
            project and operations management. Highly adaptable, detail-oriented,
            and motivated to deliver impactful results.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;
