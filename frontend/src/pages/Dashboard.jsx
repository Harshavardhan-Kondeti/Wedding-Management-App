import React from 'react';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    return <div className="text-center py-12">Please login to view dashboard</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Welcome, {user.full_name}</h1>
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Your Bookings</h2>
        <p className="text-gray-500">No bookings yet.</p>
      </div>
    </div>
  );
};

export default Dashboard;
