import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {useAuth} from "../../context/AuthContext"

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
const { register: registerUser } = useAuth();
const navigate=useNavigate()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

 const onSubmit = async (data) => {
  try {
    const payload = {
      name: data.name,
      email: data.email,
      password: data.password,
      phone: data.phone,
    };

    await registerUser(payload);

    toast.success("Account Created Successfully 🚀");

  navigate("/auth/login");
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Registration failed"
    );
  }
};

  return (
    <div className="min-h-screen flex items-start md:items-center justify-center px-4 py-6 md:py-10 overflow-y-auto bg-gradient-to-br from-purple-100 via-white to-orange-100">

      <div className="w-full max-w-md backdrop-blur-md bg-white/80 rounded-2xl shadow-lg border border-border p-5 md:p-8">

        {/* HEADER */}
        <div className="text-center mb-5">
          <h1 className="text-2xl md:text-3xl font-semibold">
            Create Account 🚀
          </h1>
          <p className="text-light text-sm">
            Join AnikaCart and start shopping
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* NAME */}
          <div>
            <label className="text-sm text-light">Full Name</label>
            <div className="flex items-center border border-border rounded-lg mt-1 px-3">
              <User size={16} />
              <input
                {...register("name", { required: "Name is required" })}
                placeholder="Enter your name"
                className="w-full px-2 py-2.5 text-[14px] outline-none"
              />
            </div>
            {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm text-light">Email</label>
            <div className="flex items-center border border-border rounded-lg mt-1 px-3">
              <Mail size={16} />
              <input
                {...register("email", { required: "Email is required" })}
                placeholder="Enter your email"
                className="w-full px-2 py-2.5 text-[14px] outline-none"
              />
            </div>
          </div>

          {/* PHONE */}
          <div>
            <label className="text-sm text-light">Mobile Number</label>
            <div className="flex items-center border border-border rounded-lg mt-1 px-3">
              <Phone size={16} />
              <span className="mr-2 text-light">+91</span>
              <input
                {...register("phone", {
                  required: "Mobile required",
                  minLength: { value: 10, message: "Must be 10 digits" },
                })}
                placeholder="Enter number"
                className="w-full px-2 py-2.5 text-[14px] outline-none"
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-light">Password</label>
            <div className="flex items-center border border-border rounded-lg mt-1 px-3">
              <Lock size={16} />
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password required",
                  minLength: { value: 6, message: "Min 6 char" },
                })}
                className="w-full px-2 py-2.5 outline-none"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* CONFIRM */}
          <div>
            <label className="text-sm text-light">Confirm Password</label>
            <div className="flex items-center border border-border rounded-lg mt-1 px-3">
              <Lock size={16} />
              <input
                type={showConfirm ? "text" : "password"}
                {...register("confirm", {
                  validate: (val) =>
                    val === watch("password") || "Passwords do not match",
                })}
                className="w-full px-2 py-2.5 outline-none"
              />
              <button type="button" onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.confirm && <p className="text-red-500 text-xs">{errors.confirm.message}</p>}
          </div>

          {/* BUTTON */}
          <button
            className="w-full py-3 text-white rounded-lg font-medium"
            style={{
              background: "linear-gradient(90deg, #FF6B00, #6D28D9)",
            }}
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-sm mt-5 text-light">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-primary">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;