import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeUser } from '../store/slices/authslice.js'
import axios from 'axios'

const Navbar = () => {
  const { user, isAuthenticated } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await axios.get(`${import.meta.env.VITE_BASE_URL}/api/user/logout`)
      dispatch(removeUser())
      setIsLoading(false)
      navigate('/')
    } catch (error) {
      console.error('Logout failed:', error)
      setIsLoading(false)
      alert('Failed to log out. Please try again later.')
    }
  }

  return (
    <nav className="bg-white z-10 shadow-lg w-full">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700">
            URL Shortener
          </Link>
          
          {/* Hamburger for md and below */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-blue-600 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-gray-700">Welcome, <span className='inline font-bold capitalize'>{user?.firstname}</span></span>
                <Link 
                  to="/userUrls" 
                  className="block  text-center bg-blue-500  hover:bg-blue-600  text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Your URL's
                </Link>
                <button 
                  disabled={isLoading}
                  onClick={()=>{setIsLoading(true);handleLogout()}}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                 { isLoading?'Logging out...':'Logout'}
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="text-white bg-blue-500 hover:bg-blue-600  rounded-lg transition-colors px-3 py-1 font-medium"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition-colors font-medium"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4">
          <div className="flex flex-col space-y-2">
            {isAuthenticated ? (
              <>
                <span className="text-gray-700">Welcome, <span className='inline font-bold capitalize'>{user?.firstname}</span></span>
                <Link 
                  to="/userUrls" 
                  className="bg-blue-500 text-center hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  Your URL's
                </Link>
                <button 
                  disabled={isLoading}
                  onClick={() => { setIsLoading(true); handleLogout(); setMenuOpen(false); }}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  {isLoading ? 'Logging out...' : 'Logout'}
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="text-white bg-blue-500 hover:bg-blue-600  rounded-lg transition-colors px-3 py-1 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition-colors font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar