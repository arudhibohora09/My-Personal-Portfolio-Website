import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaCertificate } from "react-icons/fa";

function CertificateList() {
  const { type } = useParams(); // 'academic' or 'non-academic'
  const navigate = useNavigate();

  // Certificates data (without images)
  const certificate = {
    academic: [
      {
        title: "Academic Certificate",
        description:
          "This certificate represents academic learning and achievement in web development, cloud computing, and competitive problem-solving.",
      },
    ],
    "non-academic": [
      {
        title: "Non-Academic Certificate",
        description:
          "This certificate highlights essential non-technical skills developed through communication training, leadership, and teamwork.",
      },
    ],
  };

  const list = certificate[type] || [];

  return (
    <div className="min-h-screen px-6 lg:px-32 py-20 bg-slate-50">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 px-4 py-2 bg-pink-300 rounded-lg hover:bg-pink-400 transition-colors duration-300"
      >
        &larr; Back
      </button>

      {/* Page Title */}
      <h1 className="text-4xl lg:text-5xl font-semibold text-blue-900 mb-10 text-center">
        {type === "academic" ? "Academic Certificates" : "Non-Academic Certificates"}
      </h1>

      {/* Certificate List */}
      <div className="space-y-20">
        {list.map((cert, index) => (
          <div
            key={index}
            className="p-6 border-l-4 border-pink-400 shadow-lg rounded-lg bg-white hover:shadow-2xl transition-shadow duration-300"
          >
            <h2 className="text-2xl font-semibold text-slate-800">{cert.title}</h2>
            <p className="text-slate-600 mt-2">{cert.description}</p>

            {/* Placeholder Images / Icons */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-center h-48 bg-gray-200 rounded-xl shadow-md"
                >
                  <FaCertificate className="text-6xl text-pink-400" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CertificateList;
