import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBook, FaTrophy } from "react-icons/fa";

function Certificate() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false); // <-- add animation state

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const certificateGroups = [
    {
      name: "Academic Certificates",
      description: "View all my academic achievements and certifications.",
      route: "/certificate/academic",
      icon: <FaBook className="text-6xl text-blue-500 mb-4" />,
    },
    {
      name: "Non-Academic Certificates",
      description: "View all my non-academic achievements and certifications.",
      route: "/certificate/non-academic",
      icon: <FaTrophy className="text-6xl text-yellow-500 mb-4" />,
    },
  ];

  return (
   
       <div className="w-full py-20 px-6 lg:px-20 relative ">
         <div className="w-24 h-1 mx-auto mb-10 rounded animate-gradient bg-gradient-to-r from-pink-600 via-pink-100 to-purple-600"></div>
      {/* Section Title */}
      <h1
        className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 mb-6 text-center tracking-wide transform transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
        }`}
      >
        Certificates
      </h1>

      {/* Paragraph */}
<p
  className={`text-center max-w-3xl mx-auto text-slate-700 text-lg lg:text-xl leading-relaxed mb-12 transform transition-all duration-1000 delay-200 ${
    loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
  }`}
>
  Throughout my journey, I have earned <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 font-semibold">both academic and non-academic certifications</span> that highlight my skills. Each achievement reflects my commitment to continuous learning, growth, and staying at the forefront of technology.
</p>

            {/* Certificate Groups */}
      <div className="flex flex-wrap justify-center gap-10 mt-12">
        {certificateGroups.map((group, index) => (
          <div
            key={index}
            onClick={() => navigate(group.route)}
            className={`cursor-pointer flex flex-col items-center justify-center 
                       w-full sm:w-64 md:w-72 lg:w-80 h-60 p-6 
                       bg-gradient-to-r from-purple-100 to-purple-300 
                       rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl 
                       transform transition-all duration-700 ${
                         loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                       }`}
            style={{ transitionDelay: `${index * 200}ms` }} // stagger animation
          >
            {/* Icon */}
            {group.icon}

            {/* Group Title */}
            <h2 className="text-2xl font-semibold text-slate-800 mb-2 text-center">
              {group.name}
            </h2>

            {/* Group Description */}
            <p className="text-slate-700 text-center">{group.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certificate;
