import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    search: ''
  });

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams(filters).toString();
      const response = await axios.get(`http://localhost:5000/api/vendors?${query}`);
      setVendors(response.data);
    } catch (error) {
      console.error('Error fetching vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchVendors();
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-primary/10 rounded-3xl p-8 md:p-16 mb-12 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-dark mb-6">
          Plan Your Perfect Wedding
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Find and book the best venues, photographers, and more for your special day.
        </p>
        
        <form onSubmit={handleSearch} className="bg-white p-4 rounded-xl shadow-lg max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex items-center border-b md:border-b-0 md:border-r px-4">
            <Search className="text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search vendors..." 
              className="w-full outline-none"
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>
          <div className="flex-1 flex items-center border-b md:border-b-0 md:border-r px-4">
            <MapPin className="text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Location" 
              className="w-full outline-none"
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
            />
          </div>
          <div className="flex-1 flex items-center px-4">
            <select 
              className="w-full outline-none bg-transparent"
              value={filters.category}
              onChange={(e) => setFilters({...filters, category: e.target.value})}
            >
              <option value="">All Categories</option>
              <option value="Venue">Venues</option>
              <option value="Photographer">Photographers</option>
              <option value="Catering">Catering</option>
              <option value="Music">Music</option>
            </select>
          </div>
          <button type="submit" className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition">
            Search
          </button>
        </form>
      </div>

      {/* Vendor Grid */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-6">Featured Vendors</h2>
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vendors.map((vendor) => (
              <Link to={`/vendors/${vendor.id}`} key={vendor.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100">
                <div className="h-48 bg-gray-200 relative">
                  {/* Placeholder for image */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-primary">
                    {vendor.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{vendor.business_name}</h3>
                  <div className="flex items-center text-gray-500 mb-4">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{vendor.location}</span>
                  </div>
                  <p className="text-gray-600 line-clamp-2 mb-4">{vendor.description}</p>
                  <div className="flex justify-between items-center pt-4 border-t">
                    <span className="text-primary font-medium">View Details</span>
                    <span className="text-sm text-gray-500">From $1,000</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
