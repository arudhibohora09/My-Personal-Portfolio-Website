import React, { useEffect, useState } from "react";
import { RiReactjsLine } from "react-icons/ri";

import {
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiNodedotjs,
  SiPython,
  SiMysql,
  SiFigma,
  SiPostman,

} from "react-icons/si";
import { FaAws, FaDocker } from "react-icons/fa";

function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const [loaded, setLoaded] = useState(false); // <-- add this

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const skills = {
    frontend: [
      { name: "React", icon: <RiReactjsLine className="text-7xl" style={{ color: "#61DBFB" }} /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-7xl" style={{ color: "#38B2AC" }} /> },
      { name: "JavaScript", icon: <SiJavascript className="text-7xl" style={{ color: "#F7DF1E" }} /> },
    ],
    backend: [
      { name: "Node.js", icon: <SiNodedotjs className="text-7xl" style={{ color: "#3C873A" }} /> },
      { name: "Express", icon: <SiExpress className="text-7xl" style={{ color: "#000000" }} /> },
      { name: "Python", icon: <SiPython className="text-7xl" style={{ color: "#3776AB" }} /> },
    ],
    database: [
      { name: "MongoDB", icon: <SiMongodb className="text-7xl" style={{ color: "#47A248" }} /> },
      { name: "MySQL", icon: <SiMysql className="text-7xl" style={{ color: "#4479A1" }} /> },
    ],
    tools: [
      { name: "Postman", icon: <SiPostman className="text-7xl" style={{ color: "#FF6C37" }} /> },
      { name: "Figma", icon: <SiFigma className="text-7xl" style={{ color: "#F24E1E" }} /> },
      { name: "AWS", icon: <FaAws className="text-7xl" style={{ color: "#FF9900" }} /> },
      { name: "Docker", icon: <FaDocker className="text-7xl" style={{ color: "#2496ED" }} /> },
     
    ],
  };

  const categories = ["frontend", "backend", "database", "tools"];

  return (
     <div className="w-full py-20 px-6 lg:px-20 relative">
 <div className="w-24 h-1 mx-auto mb-10 rounded animate-gradient bg-gradient-to-r from-pink-600 via-pink-100 to-purple-600"></div>

      
            {/* Section Title */}
      <h1
        className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 mb-6 text-center tracking-wide transform transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
        }`}
      >
        Skills
      </h1>

      {/* Paragraph */}
     <p
  className={`text-center max-w-3xl mx-auto text-slate-700 text-lg lg:text-xl leading-relaxed mb-12 transform transition-all duration-1000 delay-200 ${
    loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
  }`}
>
  I craft <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 font-semibold">interactive web applications</span> that are fast, responsive, and visually engaging. With expertise in <span className="text-purple-400 font-medium">React</span>, <span className="text-pink-400 font-medium">Tailwind CSS</span>, and modern development tools, I build seamless front-end experiences and efficient back-end solutions to turn ideas into reality.
</p>


           {/* Category Buttons */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeCategory === cat
                ? "bg-purple-500 text-white"
                : "border border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Skills Icons */}
      <div className="flex flex-wrap items-center justify-center gap-6">
        {skills[activeCategory]?.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center justify-center rounded-2xl border-4 border-slate-700 p-6 hover:scale-105 transition-transform duration-300"
          >
            {skill.icon}
            <span className="mt-2 text-slate-700 font-medium">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
