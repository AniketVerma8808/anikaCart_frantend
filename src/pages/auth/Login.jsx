import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth(); // 🔥 context
    const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

const onSubmit = async (data) => {
  try {
    setLoading(true);
    const user = await login(data); 
    toast.success("Login Successful ✅");

    navigate("/"); 
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Login failed ❌"
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-start md:items-center justify-center px-4 py-6 md:py-10 overflow-y-auto bg-gradient-to-br from-purple-100 via-white to-orange-100">

      <div className="w-full max-w-md backdrop-blur-md bg-white/80 rounded-2xl shadow-lg border border-border p-5 md:p-8">

        {/* HEADER */}
        <div className="text-center mb-5">
          <h1 className="text-2xl md:text-3xl font-semibold">
            Welcome Back 👋
          </h1>
          <p className="text-light text-sm">
            Login to continue shopping on AnikaCart
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* EMAIL */}
          <div>
            <label className="text-sm text-light">Email</label>
            <div className="flex items-center border border-border rounded-lg mt-1 px-3 focus-within:ring-2 focus-within:ring-primary">
              <Mail size={16} className="text-light" />
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email",
                  },
                })}
                placeholder="Enter your email"
                className="w-full px-2 py-2.5 text-[14px] outline-none bg-transparent"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-light">Password</label>
            <div className="flex items-center border border-border rounded-lg mt-1 px-3 focus-within:ring-2 focus-within:ring-primary">
              <Lock size={16} className="text-light" />

              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
                placeholder="Enter your password"
                className="w-full px-2 py-2.5 text-[14px] outline-none bg-transparent"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
             <div className="text-right mt-1">
    <Link
      to="/auth/forgot-password"
      className="text-xs text-primary hover:underline"
    >
      Forgot Password?
    </Link>
  </div>
          </div>

          {/* BUTTON */}
          <button
            disabled={loading}
            className="w-full py-3 text-white rounded-lg font-medium flex justify-center items-center gap-2 disabled:opacity-70"
            style={{
              background: "linear-gradient(90deg, #FF6B00, #6D28D9)",
            }}
          >
            {loading ? "Please wait..." : "Login"}
          </button>

        </form>

        <p className="text-center text-sm mt-5 text-light">
          Don’t have an account?{" "}
          <Link to="/auth/register" className="text-primary">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;