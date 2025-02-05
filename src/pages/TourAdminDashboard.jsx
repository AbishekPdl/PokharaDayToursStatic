import React, { useState } from 'react';
import { PlusCircle, Package, Users, Calendar, Settings } from 'lucide-react';

export const TourAdminDashboard = () => {
  const [packages, setPackages] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPackage, setNewPackage] = useState({
    title: '',
    destination: '',
    duration: '',
    price: '',
    description: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPackage(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPackages(prev => [...prev, { ...newPackage, id: Date.now() }]);
    setNewPackage({
      title: '',
      destination: '',
      duration: '',
      price: '',
      description: ''
    });
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="fixed w-64 h-full bg-gray-800 p-4">
        <div className="text-white text-xl font-bold mb-8">Tour Admin</div>
        <nav className="space-y-4">
          <a href="#" className="flex items-center text-gray-300 hover:text-white">
            <Package className="mr-2" size={20} />
            Packages
          </a>
          <a href="#" className="flex items-center text-gray-300 hover:text-white">
            <Users className="mr-2" size={20} />
            Customers
          </a>
          <a href="#" className="flex items-center text-gray-300 hover:text-white">
            <Calendar className="mr-2" size={20} />
            Bookings
          </a>
          <a href="#" className="flex items-center text-gray-300 hover:text-white">
            <Settings className="mr-2" size={20} />
            Settings
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Tour Packages</h1>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            <PlusCircle className="mr-2" size={20} />
            Add Package
          </button>
        </div>

        {/* Add Package Form */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Add New Package</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={newPackage.title}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Destination</label>
                  <input
                    type="text"
                    name="destination"
                    value={newPackage.destination}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={newPackage.duration}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Price</label>
                  <input
                    type="number"
                    name="price"
                    value={newPackage.price}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    name="description"
                    value={newPackage.description}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                    rows="4"
                    required
                  ></textarea>
                </div>
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                  >
                    Save Package
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map(pkg => (
            <div key={pkg.id} className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">{pkg.title}</h3>
              <p className="text-gray-600 mb-2">{pkg.destination}</p>
              <p className="text-gray-600 mb-2">{pkg.duration}</p>
              <p className="text-xl font-bold text-blue-500 mb-2">${pkg.price}</p>
              <p className="text-gray-600">{pkg.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

