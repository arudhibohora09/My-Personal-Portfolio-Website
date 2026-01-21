import React from "react";
import { useParams, useNavigate } from "react-router-dom";

// Import certificate images correctly
import ac1 from "../../assets/ac1.png";
import ac2 from "../../assets/ac2.png";
import ac5 from "../../assets/ac5.jpeg";
import na1 from "../../assets/na1.jpg";
import na3 from "../../assets/na3.jpeg";
import na5 from "../../assets/na5.jpeg";

function CertificateList() {
  const { type } = useParams(); // 'academic' or 'non-academic'
  const navigate = useNavigate();

  const certificate = {
    academic: [
      {
        title: "Academic Certificate",
        description:
          "This certificate represents academic learning and achievement in web development, cloud computing, and competitive problem-solving. Training in Web Development by Hitesh Choudhary strengthened my understanding of modern web technologies and practical development workflows, while AWS for Beginners provided foundational knowledge of cloud services and deployment concepts. Securing 2nd Runner-Up at the Nepal Master Mind national competition reflects strong analytical thinking, consistency, and the ability to perform under competitive pressure.",
        images: [ac1, ac2, ac5],
      },
    ],
    "non-academic": [
      {
        title: "Non-Academic Certificate",
        description:
          "This certificate highlights essential non-technical skills developed through communication training, leadership, and teamwork. Completing the 21 Days Confident Communication Class by Mannsi Agrawal strengthened my confidence, clarity in expression, and interpersonal communication. Serving as the Secretary of the NCE IT Club enhanced my organizational, coordination, and leadership abilities, while participation in CodeStorm-NCE further improved teamwork, adaptability, and time management skills for professional environments.",
        images: [na1, na3, na5],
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

            {/* Images Gallery */}
            <div className="mt-8 space-y-10">
              {cert.images.map((img, i) => (
                <div
                  key={i}
                  className="relative group max-w-3xl mx-auto rounded-xl overflow-hidden shadow-xl"
                >
                  {/* Certificate Image */}
                  <img
                    src={img}
                    alt={`${cert.title} - ${i + 1}`}
                    className="w-full object-contain bg-slate-100"
                  />

                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 py-3 px-4">
                    <p className="text-white text-sm lg:text-base font-medium text-center">
                      {cert.title}
                    </p>
                  </div>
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
