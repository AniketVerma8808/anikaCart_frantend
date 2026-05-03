import React from "react";
import { Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    toast.success("OTP sent to your email 📩");
    navigate("/auth/verify-otp");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-purple-100 via-white to-orange-100">

      <div className="w-full max-w-md bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-border">

        <h2 className="text-2xl font-semibold text-center mb-2">
          Forgot Password 🔐
        </h2>
        <p className="text-sm text-light text-center mb-5">
          Enter your email to receive OTP
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <div>
            <label className="text-sm text-light">Email</label>
            <div className="flex items-center border border-border rounded-lg px-3 mt-1">
              <Mail size={16} />
              <input
                {...register("email", { required: "Email required" })}
                className="w-full px-2 py-2.5 outline-none"
                placeholder="Enter your email"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email.message}</p>
            )}
          </div>

          <button className="w-full py-3 text-white rounded-lg font-medium"
            style={{ background: "linear-gradient(90deg, #FF6B00, #6D28D9)" }}>
            Send OTP
          </button>

        </form>

        <p className="text-center text-sm mt-4 text-light">
          Back to{" "}
          <Link to="/auth/login" className="text-primary">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default ForgotPassword;