import { useEffect, useRef, useState } from "react";

function Footer() {
  const footerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Fade-in on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (footerRef.current) observer.observe(footerRef.current);

    return () => observer.disconnect();
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative mt-32  py-20 font-sans"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Gradient Divider */}
      <div className="h-[2px] w-2/4 mx-auto bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 mb-10 rounded-full" />

      {/* Footer Content */}
      <div
        className={`max-w-4xl mx-auto px-6 text-center transition-all duration-700 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <p className="text-sm text-blue-900 font-medium tracking-wide mb-2">
          © {new Date().getFullYear()} Arudhi Bohora. All rights reserved.
        </p>

        <p className="mt-2 text-base text-blue-900 font-normal mb-2">
          Crafting meaningful digital experiences with code, curiosity, and creativity.
        </p>
     </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute right-6 -top-6 px-4 py-2 bg-yellow-700 text-white text-sm rounded-full shadow-lg hover:scale-105 transition-transform"
      >
        Back to top ↑
      </button>
    </footer>
  );
}

export default Footer;
