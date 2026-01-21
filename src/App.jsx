import Navbar from './components/Navbar/Navbar.jsx'; 
import Home from './components/Home/Home.jsx'; 
import Project from './components/Project/Project.jsx';
import ProjectDetail from "./components/Project/ProjectDetail";
import Skills from './components/Skills/Skills.jsx';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Certificate from './components/Certificate/Certificate.jsx';
import CertificateList from './components/Certificate/CertificateList.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';

function App() {
  return ( 
    <div className="overflow-hidden text-yellow-700 antialiased selection:bg-cyan-300 selection:text-cyan-900 min-h-screen relative">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 rotate-180 bg-white bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]" />
      </div>

      <Router>
        <Navbar />

        <Routes>
          {/* HOME */}
          <Route
            path="/"
            element={
              <>
                <Home />
              
                <Footer />
              </>
            }
          />

          {/* PROJECT LIST PAGE */}
          <Route
            path="/projects"
            element={
              <>
                <Project />
                <Skills />
                <Certificate />
                <Contact />
                <Footer />
              </>
            }
          />

          {/* PROJECT DETAILS */}
          <Route path="/project/:id" element={<ProjectDetail />} />

          {/* CERTIFICATES */}
          <Route path="/certificate/:type" element={<CertificateList />} />
        </Routes>
      </Router>

    </div>
  ); 
}

export default App;
