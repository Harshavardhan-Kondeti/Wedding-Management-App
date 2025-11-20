import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-primary hover:text-primary/80">
            <Heart className="h-8 w-8" fill="currentColor" />
            <span className="text-2xl font-serif font-bold">EverAfter</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-primary">Find Vendors</Link>
            <Link to="/dashboard" className="text-gray-600 hover:text-primary">My Wedding</Link>
            <Link to="/login" className="text-gray-600 hover:text-primary">Login</Link>
            <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition">
              Sign Up
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 text-gray-600 hover:text-primary">Find Vendors</Link>
            <Link to="/dashboard" className="block px-3 py-2 text-gray-600 hover:text-primary">My Wedding</Link>
            <Link to="/login" className="block px-3 py-2 text-gray-600 hover:text-primary">Login</Link>
            <Link to="/register" className="block px-3 py-2 text-primary font-medium">Sign Up</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
