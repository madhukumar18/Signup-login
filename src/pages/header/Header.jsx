
import { Link } from "react-router";

const Header = () => {
  return (

      <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              MyApp
            </Link>
          </div>

          {/* Links */}
          <div className="flex space-x-6 items-center">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Home
            </Link>
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Login
            </Link>

            <Link
              to="/sign-up"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              SignUp
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header
