import { useState } from "react"
import { FaBars, FaLaptopCode, FaTimes } from "react-icons/fa"
import { Link, NavLink } from "react-router"

const Navbar = () => {
  const base = 'transition hover:text-blue-400'
  const active = 'text-blue-400 font-semibold border-b py-1'
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-gray-800 border-b border-gray-700 text-white shadow-md stycky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to='/' className='flex items-center gap-2 text-lg font-bold text-blue-300'>
        <FaLaptopCode className="text-blue-400 text-xl" />
        </NavLink> 
        <Link to='/'>
        <span className="md:text-3xl text-xl">The Friendly Developer</span>
        </Link>
        {/* desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="space-x-4 text-sm text-gray-300">
            <NavLink className={({isActive}) => isActive ? active : base} to='/'>Home</NavLink>
            <NavLink className={({isActive}) => isActive ? active : base} to='/projects'>Projects</NavLink>
            <NavLink className={({isActive}) => isActive ? active : base} to='/blog'>Blog</NavLink>
            <NavLink className={({isActive}) => isActive ? active : base} to='/about'>About</NavLink>
            <NavLink className={({isActive}) => isActive ? active : base} to='/contact'>Contact</NavLink>
          </div>
        </div>
      {/* hamburger menu */}
        <div className="md:hidden flex items-center gap-4">
          <button className="text-blue-400 text-xl cursor-pointer" title="Menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {/* Mobile Nav */}
      {menuOpen && (
        <div className="bg-gray-800 border-t border-gray-700 px-6 py-4 space-y-2 space-x-4 text-center md:hidden">
            <NavLink onClick={() => setMenuOpen(false)} className={({isActive}) => isActive ? active : base} to='/'>Home</NavLink>
            <NavLink onClick={() => setMenuOpen(false)}  className={({isActive}) => isActive ? active : base} to='/projects'>Projects</NavLink>
            <NavLink onClick={() => setMenuOpen(false)}  className={({isActive}) => isActive ? active : base} to='/blog'>Blog</NavLink>
            <NavLink onClick={() => setMenuOpen(false)}  className={({isActive}) => isActive ? active : base} to='/about'>About</NavLink>
            <NavLink onClick={() => setMenuOpen(false)}  className={({isActive}) => isActive ? active : base} to='/contact'>Contact</NavLink>
        </div>
      )}
    </nav>
  )
}

export default Navbar
