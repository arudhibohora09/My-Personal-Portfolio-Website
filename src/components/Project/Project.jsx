import React, { useEffect, useState } from "react";
import Project1 from "../../assets/project1.png";
import Project2 from "../../assets/project2.png";
import Project3 from "../../assets/project3.png";
import { useNavigate } from "react-router-dom";

function Project() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Educational Website (Pre-School) – Frontend Development",
      description:
        "A child-friendly and colorful educational website designed for pre-school learning, emphasizing accessibility, simple navigation, and engaging UI components. Promotes interactive learning through games and activities.",
      image: Project1,
      github: "https://github.com/arudhibohora09/Educational-Website-Pre-School-Frontend-Development-", 
    },
    {
      id: 2,
      title: "Hospitality Resort Website – Frontend Development",
      description:
        "A modern and elegant resort website built with React and Tailwind CSS, focusing on smooth animations, responsive layouts, and a premium user experience. Encourages bookings and showcases amenities effectively.",
      image: Project2,
      github: "https://github.com/arudhibohora09/Hospitality-Resort-Website-Frontend-Development-",
    },
    {
      id: 3,
      title: "Nepali News Headline Generation Using mBART",
      description:
        "An AI-based project that generates Nepali news headlines using the mBART model, focusing on NLP, multilingual understanding, and abstractive summarization. Enhances news consumption with concise headlines.",
      image: Project3,
    },
  ];

  return (
    // 🔹 ADD ID HERE (THIS IS THE KEY CHANGE)
    <section
      id="projects"
      className="w-full py-8 px-8 lg:px-20 relative scroll-mt-24"
    >
      {/* Animated Gradient Top Border */}
      <div className="w-24 h-1 mx-auto mb-10 rounded animate-gradient bg-gradient-to-r from-pink-600 via-pink-100 to-purple-600"></div>

      {/* Section Title */}
      <h1
        className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 mb-16 text-center tracking-wide transform transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
        }`}
      >
        Projects
      </h1>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className={`group bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transform transition-all duration-700 delay-${idx * 200} ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            onClick={() => navigate(`/project/${project.id}`)}
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-xl font-semibold text-blue-900 mb-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.title}
                </a>
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Animated Gradient Bar */}
            <div className="h-1 w-full bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Project;
