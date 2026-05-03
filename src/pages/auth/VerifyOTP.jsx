import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const VerifyOTP = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    toast.success("OTP Verified ✅");
    navigate("/auth/reset-password");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-purple-100 via-white to-orange-100">

      <div className="w-full max-w-md bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-border">

        <h2 className="text-2xl font-semibold text-center mb-2">
          Verify OTP 🔢
        </h2>

        <p className="text-sm text-light text-center mb-5">
          Enter the OTP sent to your email
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <input
            {...register("otp", { required: "OTP required" })}
            placeholder="Enter OTP"
            className="w-full border border-border rounded-lg px-3 py-3 outline-none text-center tracking-widest"
          />

          {errors.otp && (
            <p className="text-red-500 text-xs text-center">
              {errors.otp.message}
            </p>
          )}

          <button className="w-full py-3 text-white rounded-lg font-medium"
            style={{ background: "linear-gradient(90deg, #FF6B00, #6D28D9)" }}>
            Verify OTP
          </button>

        </form>

      </div>
    </div>
  );
};

export default VerifyOTP;