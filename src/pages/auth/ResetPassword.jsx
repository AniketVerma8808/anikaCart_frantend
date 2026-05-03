import React, { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    toast.success("Password Reset Successful 🔥");
    navigate("/auth/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-purple-100 via-white to-orange-100">

      <div className="w-full max-w-md bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-border">

        <h2 className="text-2xl font-semibold text-center mb-5">
          Reset Password 🔑
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* PASSWORD */}
          <div className="flex items-center border border-border rounded-lg px-3">
            <Lock size={16} />
            <input
              type={show ? "text" : "password"}
              {...register("password", { required: "Required" })}
              placeholder="New Password"
              className="w-full px-2 py-2.5 outline-none"
            />
            <button type="button" onClick={() => setShow(!show)}>
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* CONFIRM */}
          <input
            type="password"
            {...register("confirm", {
              validate: (val) =>
                val === watch("password") || "Passwords do not match",
            })}
            placeholder="Confirm Password"
            className="w-full border border-border rounded-lg px-3 py-2.5 outline-none"
          />

          {errors.confirm && (
            <p className="text-red-500 text-xs">
              {errors.confirm.message}
            </p>
          )}

          <button className="w-full py-3 text-white rounded-lg font-medium"
            style={{ background: "linear-gradient(90deg, #FF6B00, #6D28D9)" }}>
            Reset Password
          </button>

        </form>

      </div>
    </div>
  );
};

export default ResetPassword;