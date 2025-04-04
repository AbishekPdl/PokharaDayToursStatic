import React, { useState, useEffect } from "react";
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
  KeyRound,
  RefreshCw,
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

// OTP validation schema
const otpSchema = z.object({
  otp: z
    .string()
    .min(6, { message: "OTP must be at least 6 characters" })
    .max(6, { message: "OTP must be exactly 6 characters" })
    .regex(/^[0-9]+$/, { message: "OTP must contain only numbers" }),
});

function AddVendor({ showAddVendor, setShowAddVendor, setReloadTrigger }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [isOtp, setIsOtp] = useState(true);
  const [otpExpiryTime, setOtpExpiryTime] = useState(null);

  const [isResendingOtp, setIsResendingOtp] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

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

  // OTP form handling
  const {
    control: otpControl,
    handleSubmit: handleOtpSubmit,
    reset: resetOtp,
    formState: { errors: otpErrors },
  } = useForm({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  // Vendor types
  const vendorTypes = [
    { value: "hotel", label: "Hotel", icon: Building2 },
    { value: "bus", label: "Bus", icon: BusFront },
  ];

  // Calculate remaining time for OTP
  const getRemainingTime = () => {
    if (!otpExpiryTime) return 0;

    const now = new Date().getTime();
    const remaining = otpExpiryTime - now;
    return remaining > 0 ? Math.floor(remaining / 1000) : 0;
  };

  const [remainingTime, setRemainingTime] = useState(0);

  // Update remaining time every second
  useEffect(() => {
    let interval;

    if (showOtpModal && otpExpiryTime) {
      // Set initial remaining time
      setRemainingTime(getRemainingTime());

      // Update every second
      interval = setInterval(() => {
        const newRemaining = getRemainingTime();
        setRemainingTime(newRemaining);

        if (newRemaining <= 0) {
          clearInterval(interval);
        }
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [showOtpModal, otpExpiryTime]);

  // Update resend cooldown every second
  useEffect(() => {
    let interval;

    if (resendCooldown > 0) {
      interval = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [resendCooldown]);

  // Form submission handler
  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await api.post("/api/super-admin/my-vendor-save", {
        vendorName: data.name,
        vendorEmail: data.email,
        vendorPassword: data.password,
        contact: data.contact,
        address: data.address,
        vendorType: data.vendorType,
      });

      // Save email for OTP verification
      setRegisteredEmail(data.email);

      // Set OTP expiry time (5 minutes from now)
      const expiryTime = new Date().getTime() + 5 * 60 * 1000;
      setOtpExpiryTime(expiryTime);

      // Success handling
      toast.success(`Vendor created. Please verify with OTP sent to email.`);

      // Show OTP modal
      setShowOtpModal(true);
      reset();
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

  // OTP verification handler
  const onOtpSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await api.post("/api/super-admin/verify-otp", {
        email: registeredEmail,
        otp: data.otp,
      });

      // Success handling
      toast.success("Vendor verified successfully");

      // Reset OTP form and close modal
      resetOtp();
      setShowOtpModal(false);

      // Trigger updates and close vendor modal
      setReloadTrigger((prev) => !prev);
      setShowAddVendor(false);
    } catch (err) {
      // Error handling
      const errorMessage =
        err.response?.data?.message || "Failed to verify OTP";
      toast.error(errorMessage);
      console.error("OTP verification error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Resend OTP handler
  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;

    setIsResendingOtp(true);
    try {
      const response = await api.post("/api/super-admin/resend-otp", null, {
        params: { email: registeredEmail },
      });

      // Success handling
      toast.success("New OTP sent to your email");

      // Set new expiry time (5 minutes from now)
      const expiryTime = new Date().getTime() + 5 * 60 * 1000;
      setOtpExpiryTime(expiryTime);

      // Set cooldown for resend button (60 seconds)
      setResendCooldown(60);
    } catch (err) {
      // Error handling
      const errorMessage =
        err.response?.data?.message || "Failed to resend OTP";
      toast.error(errorMessage);
      console.error("Resend OTP error:", err);
    } finally {
      setIsResendingOtp(false);
    }
  };

  // Close all modals and reset forms
  const handleCloseAll = () => {
    setShowOtpModal(false);
    setShowAddVendor(false);
    reset();
    resetOtp();
  };

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <>
      {/* Vendor Registration Modal */}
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
          ${showAddVendor && !showOtpModal ? "visible" : "invisible"}
        `}
        onClick={
          showAddVendor && !showOtpModal
            ? (e) => e.target === e.currentTarget && setShowAddVendor(false)
            : undefined
        }
        style={{
          backdropFilter:
            showAddVendor && !showOtpModal ? "blur(5px)" : "blur(0px)",
          pointerEvents: showAddVendor && !showOtpModal ? "auto" : "none",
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
            ${
              showAddVendor && !showOtpModal
                ? "scale-100 opacity-100"
                : "scale-95 opacity-0"
            }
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
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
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
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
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

              {/* Address Input */}
              <div>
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

      {/* OTP Verification Modal */}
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
          ${showOtpModal ? "visible" : "invisible"}
        `}
        onClick={
          showOtpModal
            ? (e) => e.target === e.currentTarget && handleCloseAll()
            : undefined
        }
        style={{
          backdropFilter: showOtpModal ? "blur(5px)" : "blur(0px)",
          pointerEvents: showOtpModal ? "auto" : "none",
        }}
      >
        <div
          className={`
            w-full 
            max-w-md 
            bg-white 
            rounded-lg 
            shadow-xl 
            p-6 
            transform 
            transition-all 
            duration-300 
            ${showOtpModal ? "scale-100 opacity-100" : "scale-95 opacity-0"}
          `}
          style={{
            border: "1px solid #e5e7eb",
            boxShadow:
              "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          }}
        >
          <div className="flex justify-between items-center mb-6 border-b pb-4">
            <h2 className="text-2xl font-bold text-gray-800">Verify OTP</h2>
            <button
              onClick={handleCloseAll}
              className="text-gray-500 hover:text-red-500 transition-colors"
            >
              <XCircle size={24} />
            </button>
          </div>

          <div className="mb-4 text-gray-600">
            <p>
              An OTP has been sent to{" "}
              <span className="font-semibold">{registeredEmail}</span>.
            </p>
            <p className="mt-1">
              Please enter the 6-digit code to verify your account.
            </p>
            <div className="mt-2 text-sm font-medium">
              {remainingTime > 0 ? (
                <span className="text-red-600">
                  Expires in: {formatTime(remainingTime)}
                </span>
              ) : (
                <span className="text-red-500">OTP expired</span>
              )}
            </div>
          </div>

          <form onSubmit={handleOtpSubmit(onOtpSubmit)}>
            <div className="mb-6">
              <label
                htmlFor="otp"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                OTP Code
              </label>
              <Controller
                name="otp"
                control={otpControl}
                render={({ field }) => (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <KeyRound className="text-gray-400" size={20} />
                    </div>
                    <input
                      {...field}
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      maxLength={6}
                      disabled={remainingTime <= 0}
                      className={`
                        w-full 
                        pl-10 
                        pr-3 
                        py-3
                        text-center
                        tracking-widest
                        font-mono
                        text-lg
                        border 
                        rounded 
                        focus:outline-none 
                        focus:ring-1 
                        ${
                          remainingTime <= 0
                            ? "bg-gray-100 cursor-not-allowed"
                            : ""
                        }
                        ${
                          otpErrors.otp
                            ? "border-red-500 focus:ring-red-200"
                            : "border-gray-300 focus:ring-blue-200"
                        }
                      `}
                    />
                  </div>
                )}
              />
              {otpErrors.otp && (
                <p className="text-red-500 text-xs mt-1">
                  {otpErrors.otp.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="submit"
                disabled={isSubmitting || remainingTime <= 0}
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
                    isSubmitting || remainingTime <= 0
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-customCyan hover:bg-blue-600 focus:ring-blue-300"
                  }
                `}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <CheckCircle className="mr-2 animate-pulse" />
                    Verifying...
                  </div>
                ) : remainingTime <= 0 ? (
                  "OTP Expired"
                ) : (
                  "Verify OTP"
                )}
              </button>

              <button
                type="button"
                onClick={handleResendOtp}
                disabled={isResendingOtp || resendCooldown > 0}
                className={`
                  flex
                  items-center
                  justify-center
                  w-full 
                  py-2 
                  rounded 
                  font-medium 
                  transition-all 
                  focus:outline-none 
                  ${
                    isResendingOtp || resendCooldown > 0
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }
                `}
              >
                {isResendingOtp ? (
                  <>
                    <RefreshCw size={16} className="mr-2 animate-spin" />
                    Sending...
                  </>
                ) : resendCooldown > 0 ? (
                  `Resend OTP in ${resendCooldown}s`
                ) : (
                  <>
                    <RefreshCw size={16} className="mr-2" />
                    Resend OTP
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddVendor;
