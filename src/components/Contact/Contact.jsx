import React, { useEffect, useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    feedback: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
      const url = "https://script.google.com/macros/s/AKfycbzB8bjLsx2JxcSyqnYDrvF1iok9As0a6BLs_Hc4plV3psUZM6_DAdzOg9zwzz6lYeE9/exec"; // replace with your Apps Script URL
      const params = new URLSearchParams(formData);

      const response = await fetch(url + "?" + params.toString(), {
        method: "POST",
      });
      const result = await response.json();

      if (result.status === "success") {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          company: "",
          message: "",
          feedback: "",
        });
        // Optional: hide message after 3s
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        alert("Error submitting form: " + result.error);
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Error submitting form. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-16 px-4">
       <div className="w-24 h-1 mx-auto mb-10 rounded animate-gradient bg-gradient-to-r from-pink-600 via-pink-100 to-purple-600"></div>
      <h1
        className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 mb-6 text-center transform transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
        }`}
      >
        Connect with Me!
      </h1>

      <p
  className={`text-center text-slate-700 text-lg sm:text-xl lg:text-2xl max-w-2xl mb-12 leading-relaxed transform transition-all duration-1000 delay-200 ${
    loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
  }`}
>
  I’d love to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 font-semibold">hear from you</span>! Fill out this form and <span className="text-purple-400 font-medium">share your message or feedback</span>.
</p>


      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-5 transform transition-all duration-1000 delay-400 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <input
          type="text"
          name="company"
          placeholder="Company Name (optional)"
          value={formData.company}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />

        <textarea
          name="message"
          placeholder="Short Message"
          rows="3"
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none transition"
        />

        <textarea
          name="feedback"
          placeholder="Feedback"
          rows="3"
          value={formData.feedback}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none transition"
        />

        <button
          type="submit"
          className="px-6 py-3 bg-pink-500 text-white font-semibold rounded-md hover:bg-pink-600 transition-colors duration-300"
        >
          Submit
        </button>

        {submitted && (
          <p className="text-blue-600 font-medium mt-2 text-center">
            Thank you! Your message has been submitted.
          </p>
        )}
      </form>
    </div>
  );
}

export default Contact;
