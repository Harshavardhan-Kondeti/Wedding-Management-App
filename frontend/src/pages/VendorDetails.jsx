import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Star, Check, Calendar } from 'lucide-react';

const VendorDetails = () => {
  const { id } = useParams();
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState({
    date: '',
    packageId: '',
    message: ''
  });

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/vendors/${id}`);
        setVendor(response.data);
      } catch (error) {
        console.error('Error fetching vendor:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVendor();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    alert('Booking feature coming soon! (Requires Auth)');
    // TODO: Implement booking submission
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!vendor) return <div className="text-center py-12">Vendor not found</div>;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="relative h-96 rounded-3xl overflow-hidden mb-8 bg-gray-200">
        <div className="absolute inset-0 bg-black/30 flex items-end p-8">
          <div className="text-white">
            <span className="bg-primary px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              {vendor.category}
            </span>
            <h1 className="text-4xl font-bold mb-2">{vendor.business_name}</h1>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              <span>{vendor.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-4">About</h2>
            <p className="text-gray-600 leading-relaxed">{vendor.description}</p>
          </section>

          <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-6">Packages</h2>
            <div className="space-y-4">
              {vendor.Packages && vendor.Packages.map((pkg) => (
                <div key={pkg.id} className="border rounded-xl p-6 hover:border-primary transition cursor-pointer"
                     onClick={() => setBookingData({...bookingData, packageId: pkg.id})}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{pkg.name}</h3>
                    <span className="text-xl font-bold text-primary">${pkg.price}</span>
                  </div>
                  <p className="text-gray-600">{pkg.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24 border border-gray-100">
            <h3 className="text-xl font-bold mb-6">Request Booking</h3>
            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input 
                    type="date" 
                    className="w-full pl-10 p-3 border rounded-lg outline-none focus:border-primary"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Package</label>
                <select 
                  className="w-full p-3 border rounded-lg outline-none focus:border-primary"
                  value={bookingData.packageId}
                  onChange={(e) => setBookingData({...bookingData, packageId: e.target.value})}
                  required
                >
                  <option value="">Choose a package...</option>
                  {vendor.Packages && vendor.Packages.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>{pkg.name} - ${pkg.price}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  className="w-full p-3 border rounded-lg outline-none focus:border-primary h-32"
                  placeholder="Tell us about your event..."
                  value={bookingData.message}
                  onChange={(e) => setBookingData({...bookingData, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary/90 transition">
                Send Request
              </button>
              <p className="text-xs text-center text-gray-500 mt-4">
                You won't be charged yet.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDetails;
