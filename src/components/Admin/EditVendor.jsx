import React, { useState } from "react";
import api from "../../api/api";
import {
  X,
  User,
  Mail,
  Briefcase,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Phone,
  MapPin,
} from "lucide-react";
import { toast } from "react-toastify";

const EditVendor = ({
  showEditVendor,
  setShowEditVendor,
  formData,
  vendorId,
  setFormData,
  setReloadTrigger,
}) => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setShowEditVendor(false);
    setError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleActiveStatus = () => {
    setFormData((prev) => ({ ...prev, vendorActive: !prev.vendorActive }));
  };
console.log(formData);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.put(
        `/api/super/admin/my-vendor-update/${vendorId}`,
        {
          vendorName: formData.vendorName,
          vendorEmail: formData.vendorEmail,
          address: formData.address,
          contact: formData.contact,
          vendorType: formData.vendorType,
          active: formData.vendorActive,
        }
      );

      if (response.status === 200) {
        setReloadTrigger((prev) => !prev);
        handleClose();
        toast.success("Vendor updated successfully!");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Error updating vendor");
      console.error("Error updating vendor:", error);
      toast.error("Failed to update vendor. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!showEditVendor) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
      onClick={
        showEditVendor
          ? (e) => e.target === e.currentTarget && setShowEditVendor(false)
          : undefined
      }
      style={{
        backdropFilter: showEditVendor ? "blur(5px)" : "blur(0px)",
        pointerEvents: showEditVendor ? "auto" : "none",
        transition: showEditVendor ? "all 300ms" : "none",
      }}
    >
      <div className="bg-white rounded-lg p-6 max-w-xl w-full mx-4 shadow-xl transform transition-all duration-300 border border-gray-200">
        <div className="flex justify-between items-center mb-4 border-b pb-4">
          <h2 className="text-xl font-semibold text-gray-800">Edit Vendor</h2>
          <button
            onClick={handleClose}
            className="p-1 rounded-md hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Vendor Name Input */}
            <div className="space-y-1">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                Vendor Name
              </label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  name="vendorName"
                  value={formData.vendorName}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 rounded-md border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none transition-all text-sm"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="email"
                  name="vendorEmail"
                  value={formData.vendorEmail}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 rounded-md border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none transition-all text-sm"
                  required
                />
              </div>
            </div>

            {/* Contact Number (Placeholder) */}
            <div className="space-y-1">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                Contact Number
              </label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  className="w-full pl-9 pr-3 py-2 rounded-md border border-gray-200 bg-gray-50 cursor-not-allowed text-sm"
                  value="+1 (555) 123-4567"
                  disabled
                />
              </div>
            </div>

            {/* Vendor Type Select */}
            <div className="space-y-1">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                Vendor Type
              </label>
              <div className="relative">
                <Briefcase
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <select
                  name="vendorType"
                  value={formData.vendorType}
                  onChange={handleChange}
                  className="w-full pl-9 pr-8 py-2 rounded-md border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none transition-all appearance-none text-sm"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="hotel">Hotel</option>
                  <option value="bus">Bus</option>
                </select>
                <ChevronDown
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={16}
                />
              </div>
            </div>

            {/* Address (Placeholder) */}
            <div className="space-y-1 md:col-span-2">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                Address
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  className="w-full pl-9 pr-3 py-2 rounded-md border border-gray-200 bg-gray-50 cursor-not-allowed text-sm"
                  value="123 Main St, City, Country"
                  disabled
                />
              </div>
            </div>

            {/* Active Status Toggle */}
            <div className="space-y-1 md:col-span-2">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                Account Status
              </label>
              <div className="flex items-center justify-between p-2 rounded-md border border-gray-200">
                <div className="flex items-center gap-2">
                  {formData.vendorActive ? (
                    <CheckCircle2 className="text-green-500" size={16} />
                  ) : (
                    <AlertCircle className="text-red-500" size={16} />
                  )}
                  <span className="text-sm font-medium">
                    {formData.vendorActive ? "Active" : "Inactive"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={toggleActiveStatus}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                    formData.vendorActive ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                      formData.vendorActive ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-2 bg-red-100 border border-red-200 text-red-700 text-xs rounded-md flex items-center gap-2">
              <AlertCircle className="text-red-600" size={14} />
              <span>{error}</span>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex justify-end gap-2 pt-2 border-t mt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
            >
              {loading ? (
                <>
                  <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Vendor"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditVendor;
