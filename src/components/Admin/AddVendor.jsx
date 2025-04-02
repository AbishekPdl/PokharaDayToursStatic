import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  User,
  Mail,
  Lock,
  Building2,
  BusFront,
  XCircle,
  CheckCircle,
  Eye,
  EyeOff,
  Phone,
  MapPin,
} from "lucide-react";

// Zod validation schema
const vendorSchema = z
  .object({
    name: z
      .string()
      .min(2, { message: "Vendor name must be at least 2 characters" })
      .max(50, { message: "Vendor name must be less than 50 characters" }),
    email: z.string().email({ message: "Invalid email address" }),

    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" })
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        {
          message:
            "Password must include uppercase, lowercase, number, and special character",
        }
      ),
    contact: z
      .string()
      .min(10, { message: "Contact number must be at least 10 digits" })
      .max(15, { message: "Contact number must be less than 15 digits" })
      .regex(/^[0-9+]+$/, {
        message: "Contact number can only contain numbers and +",
      }),
    address: z
      .string()
      .min(5, { message: "Address must be at least 5 characters" })
      .max(100, { message: "Address must be less than 100 characters" }),
    vendorType: z.enum(["hotel", "bus"], {
      required_error: "Please select a vendor type",
    }),
        confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

function AddVendor({ showAddVendor, setShowAddVendor, setReloadTrigger }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form handling with react-hook-form and zod
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(vendorSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      contact: "",
      address: "",
      vendorType: "hotel",
    },
  });

  // Vendor types
  const vendorTypes = [
    { value: "hotel", label: "Hotel", icon: Building2 },
    { value: "bus", label: "Bus", icon: BusFront },
  ];

  // Form submission handler
  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      console.log(data);
      const response = await api.post("/api/super-admin/my-vendor-save", {
        vendorName: data.name,
        vendorEmail: data.email,
        vendorPassword: data.password,
        contact: data.contact,
        address: data.address,
        vendorType: data.vendorType,
      });

      // Success handling
      toast.success(`Vendor for ${data.vendorType} created successfully`);
      // Reset form and trigger updates
      reset();
      setReloadTrigger((prev) => !prev);
      setShowAddVendor(false);
    } catch (err) {
      // Error handling
      const errorMessage =
        err.response?.data?.message || "Failed to create vendor";
      toast.error(errorMessage);
      console.error("Registration error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`
    fixed 
    inset-0 
    z-50 
    flex 
    items-center 
    justify-center 
    bg-black 
    bg-opacity-50 
    transition-all 
    duration-300 
    ${showAddVendor ? "visible" : "invisible"}
  `}
      onClick={
        showAddVendor
          ? (e) => e.target === e.currentTarget && setShowAddVendor(false)
          : undefined
      }
      style={{
        backdropFilter: showAddVendor ? "blur(5px)" : "blur(0px)",
        pointerEvents: showAddVendor ? "auto" : "none",
      }}
    >
      <div
        className={`
      w-full 
      max-w-2xl 
      bg-white 
      rounded-lg 
      shadow-xl 
      p-6 
      transform 
      transition-all 
      duration-300 
      ${showAddVendor ? "scale-100 opacity-100" : "scale-95 opacity-0"}
    `}
        style={{
          border: "1px solid #e5e7eb",
          boxShadow:
            "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        }}
      >
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            Create Vendor Account
          </h2>
          <button
            onClick={() => setShowAddVendor(false)}
            className="text-gray-500 hover:text-red-500 transition-colors"
          >
            <XCircle size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name Input */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Vendor Name
              </label>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="text-gray-400" size={20} />
                    </div>
                    <input
                      {...field}
                      type="text"
                      placeholder="Enter vendor name"
                      className={`
                    w-full 
                    pl-10 
                    pr-3 
                    py-2 
                    border 
                    rounded 
                    focus:outline-none 
                    focus:ring-1 
                    ${
                      errors.name
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-300 focus:ring-blue-200"
                    }
                  `}
                    />
                  </div>
                )}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="text-gray-400" size={20} />
                    </div>
                    <input
                      {...field}
                      type="email"
                      placeholder="Enter business email"
                      className={`
                    w-full 
                    pl-10 
                    pr-3 
                    py-2 
                    border 
                    rounded 
                    focus:outline-none 
                    focus:ring-1 
                    ${
                      errors.email
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-300 focus:ring-blue-200"
                    }
                  `}
                    />
                  </div>
                )}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="text-gray-400" size={20} />
                    </div>
                    <input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter strong password"
                      className={`
                    w-full 
                    pl-10 
                    pr-10 
                    py-2 
                    border 
                    rounded 
                    focus:outline-none 
                    focus:ring-1 
                    ${
                      errors.password
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-300 focus:ring-blue-200"
                    }
                  `}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="
                    absolute 
                    right-3 
                    top-1/2 
                    -translate-y-1/2 
                    text-gray-500 
                    hover:text-customCyan
                    transition-colors
                  "
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                )}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password Input */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Confirm Password
              </label>
              <Controller
                name="confirmPassword"
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="text-gray-400" size={20} />
                    </div>
                    <input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      className={`
            w-full 
            pl-10 
            pr-10 
            py-2 
            border 
            rounded 
            focus:outline-none 
            focus:ring-1 
            ${
              errors.confirmPassword
                ? "border-red-500 focus:ring-red-200"
                : "border-gray-300 focus:ring-blue-200"
            }
          `}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="
            absolute 
            right-3 
            top-1/2 
            -translate-y-1/2 
            text-gray-500 
            hover:text-customCyan
            transition-colors
          "
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                )}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>


            {/* Contact Input */}
            <div>
              <label
                htmlFor="contact"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Contact Number
              </label>
              <Controller
                name="contact"
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="text-gray-400" size={20} />
                    </div>
                    <input
                      {...field}
                      type="tel"
                      placeholder="Enter contact number"
                      className={`
                    w-full 
                    pl-10 
                    pr-3 
                    py-2 
                    border 
                    rounded 
                    focus:outline-none 
                    focus:ring-1 
                    ${
                      errors.contact
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-300 focus:ring-blue-200"
                    }
                  `}
                    />
                  </div>
                )}
              />
              {errors.contact && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.contact.message}
                </p>
              )}
            </div>

            {/* Address Input - Full width */}
            <div >
              <label
                htmlFor="address"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Address
              </label>
              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="text-gray-400" size={20} />
                    </div>
                    <input
                      {...field}
                      type="text"
                      placeholder="Enter business address"
                      className={`
                    w-full 
                    pl-10 
                    pr-3 
                    py-2 
                    border 
                    rounded 
                    focus:outline-none 
                    focus:ring-1 
                    ${
                      errors.address
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-300 focus:ring-blue-200"
                    }
                  `}
                    />
                  </div>
                )}
              />
              {errors.address && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.address.message}
                </p>
              )}
            </div>

            {/* Vendor Type Selection - Full width */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vendor Type
              </label>
              <Controller
                name="vendorType"
                control={control}
                render={({ field }) => (
                  <div className="grid grid-cols-2 gap-4">
                    {vendorTypes.map((type) => (
                      <label
                        key={type.value}
                        className={`
                      flex 
                      items-center 
                      justify-center 
                      py-2 
                      border 
                      rounded 
                      cursor-pointer 
                      transition-all
                      ${
                        field.value === type.value
                          ? "bg-blue-50 border-blue-500 text-blue-700"
                          : "bg-gray-50 border-gray-300 text-gray-600 hover:bg-gray-100"
                      }
                    `}
                      >
                        <input
                          type="radio"
                          {...field}
                          value={type.value}
                          checked={field.value === type.value}
                          className="hidden"
                        />
                        <type.icon className="mr-2" size={20} />
                        <span className="text-sm">{type.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              />
              {errors.vendorType && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.vendorType.message}
                </p>
              )}
            </div>

          </div>

          {/* Submit Button - Full width */}
          <div className="mt-8 md:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`
            w-full 
            py-3 
            rounded 
            text-white 
            font-semibold 
            transition-all 
            focus:outline-none 
            focus:ring-1 
            focus:ring-offset-1
            ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-customCyan hover:bg-blue-600 focus:ring-blue-300"
            }
          `}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <CheckCircle className="mr-2 animate-pulse" />
                  Creating...
                </div>
              ) : (
                "Create Vendor Account"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddVendor;
