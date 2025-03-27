import React, { useState } from 'react';
import axios from 'axios';
import { X, User, Mail, Briefcase, ChevronDown, CheckCircle2, AlertCircle} from 'lucide-react';
import { toast } from "react-toastify";

const EditVendor = ({ showEditVendor, setShowEditVendor, formData, vendorId, setFormData, setReloadTrigger }) => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setShowEditVendor(false);
    setError('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleActiveStatus = () => {
    setFormData(prev => ({ ...prev, vendorActive: !prev.vendorActive }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.put(`http://localhost:8086/api/super-admin/my-vendor-update/${vendorId}`, {
        vendorName: formData.vendorName,
        vendorEmail: formData.vendorEmail,
        vendorType: formData.vendorType,
        active: formData.vendorActive
      });

      if (response.status === 200) {
        setReloadTrigger(prev => !prev);
        handleClose();
        toast.success("Vendor updated successfully!");
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error updating vendor');
      console.error('Error updating vendor:', error);
      toast.error("Failed to update vendor. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!showEditVendor) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
    onClick={showEditVendor  ? (e) => e.target === e.currentTarget && setShowEditVendor(false) : undefined}
    style={{
      backdropFilter: showEditVendor  ? 'blur(5px)' : 'blur(0px)',
      pointerEvents: showEditVendor  ? 'auto' : 'none',
      transition: showEditVendor  ? 'all 300ms' : 'none', 
    }}    
    >
      
      <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4 shadow-xl transform transition-all duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Edit Vendor</h2>
          <button
            onClick={handleClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-5">
            {/* Vendor Name Input */}
            <div className="space-y-1">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                Vendor Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  name="vendorName"
                  value={formData.vendorName}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  name="vendorEmail"
                  value={formData.vendorEmail}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Vendor Type Select */}
            <div className="space-y-1">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                Vendor Type
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <select
                  name="vendorType"
                  value={formData.vendorType}
                  onChange={handleChange}
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none transition-all appearance-none"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="hotel">Hotel</option>
                  <option value="bus">Bus</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>

            {/* Active Status Toggle */}
            <div className="space-y-1">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                Account Status
              </label>
              <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                <div className="flex items-center gap-2">
                  {formData.vendorActive ? (
                    <CheckCircle2 className="text-green-500" size={20} />
                  ) : (
                    <AlertCircle className="text-red-500" size={20} />
                  )}
                  <span className="text-sm font-medium">
                    {formData.vendorActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={toggleActiveStatus}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.vendorActive ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.vendorActive ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-100 border border-red-200 text-red-700 text-sm rounded-lg flex items-center gap-2">
              <AlertCircle className="text-red-600" size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 text-gray-600 hover:text-gray-800 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Updating...
                </>
              ) : (
                'Update Vendor'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditVendor;