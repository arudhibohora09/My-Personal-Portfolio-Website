import React from "react";
import { useParams, useNavigate } from "react-router-dom"; // ✅ import useNavigate
import project1Video from "../../assets/project1-demo.mp4";
import project2Video from "../../assets/project2-demo.mp4";

const projectDetails = {
  1: {
    title: "Educational Website (Pre-School) – Frontend Development",
    features: [
  "Built a responsive frontend website using React with a component-based structure",
  "Designed colorful and engaging UI components for preschoolers",
  "Responsive layout across devices using Tailwind CSS",
  "Validated layout consistency and performed manual UI testing",
  "Identified and fixed UI/usability issues",
  "Assisted with requirement interpretation and component-based planning",
    ],
    tech: ["React", "Tailwind CSS", "JavaScript"],
    video: project1Video,
  }, 
  2: {
    title: "Hospitality Resort Website – Frontend Development",
    features: [
  "Developed an interactive web interface using React animations and Tailwind CSS to deliver polished user experience",
  "Identified, documented, and tracked UI functionality defects to ensure high-quality releases",
  "Collaborated with frontend logic to validate component behavior and state changes",
  "Implemented a clear navigation bar and prominent call-to-action buttons to improve user engagement",
    ],
    tech: ["React", "Tailwind CSS", "JavaScript"],
    video: project2Video,
  },
};

function ProjectDetail() {
  const { id } = useParams();
  const project = projectDetails[id];
  const navigate = useNavigate(); // ✅ initialize navigate

  return (
    <div className="min-h-screen px-6 lg:px-32 py-12">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)} // go to previous page
        className="mb-4 px-4 py-2 bg-yellow-700 text-white rounded-lg hover:bg-yellow-500 transition-colors"
      >
        ← Back
      </button>

      <h1 className="text-4xl lg:text-5xl font-semibold text-blue-900 mb-8">
        {project.title}
      </h1>

      {/* Project Demo Video */}
      <div className="my-12 flex justify-center">
        <video
          src={project.video}
          autoPlay
          muted
          loop
          playsInline
          className="w-full max-w-4xl rounded-2xl shadow-xl border border-pink-200"
        />
      </div>

      <h2 className="text-2xl text-slate-700 mb-4">Key Features</h2>
      <ul className="list-disc ml-6 space-y-2 text-slate-600">
        {project.features.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h2 className="text-2xl text-slate-700 mt-10 mb-4">Tech Stack</h2>
      <div className="flex gap-4 flex-wrap">
        {project.tech.map((tech, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProjectDetail;
