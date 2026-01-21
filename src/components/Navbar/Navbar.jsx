import logo from '../../assets/logoo.png'
import { FaLinkedin, FaGithub, FaFacebook, FaInstagram } from 'react-icons/fa'

function Navbar() {
  return (
    <nav className="mb-20 flex items-center justify-between h-[20vh] py-6 px-8 bg-gradient-to-t from-pink-100 to-white">
      
      {/* Logo */}
      <div className="flex flex-shrink-0 items-center">
        <img className="mx-2 w-40" src={logo} alt="Logo" />
      </div>

      {/* Social Icons */}
      <div className="flex m-8 items-center justify-center gap-6 text-2xl text-yellow-700">
        
        <a
          href="https://www.linkedin.com/in/arudhi0109/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 hover:scale-110 transition duration-300"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://github.com/arudhibohora09"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 hover:scale-110 transition duration-300"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.facebook.com/arudhi.bohora.9/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 hover:scale-110 transition duration-300"
        >
          <FaFacebook />
        </a>

        <a
          href="https://www.instagram.com/arudhi_bohora/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 hover:scale-110 transition duration-300"
        >
          <FaInstagram />
        </a>

      </div>
    </nav>
  )
}

export default Navbar
