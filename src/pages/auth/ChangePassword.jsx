import React from "react";
import { useForm } from "react-hook-form";
import { Lock } from "lucide-react";
import { toast } from "react-toastify";

const ChangePassword = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    toast.success("Password Changed Successfully 🔐");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-purple-100 via-white to-orange-100">

      <div className="w-full max-w-md bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-border">

        <h2 className="text-2xl font-semibold text-center mb-5">
          Change Password 🔄
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <input
            {...register("oldPassword", { required: "Required" })}
            type="password"
            placeholder="Old Password"
            className="w-full border border-border rounded-lg px-3 py-2.5 outline-none"
          />

          <input
            {...register("newPassword", { required: "Required" })}
            type="password"
            placeholder="New Password"
            className="w-full border border-border rounded-lg px-3 py-2.5 outline-none"
          />

          <input
            {...register("confirmPassword", {
              validate: (val) =>
                val === watch("newPassword") || "Passwords do not match",
            })}
            type="password"
            placeholder="Confirm Password"
            className="w-full border border-border rounded-lg px-3 py-2.5 outline-none"
          />

          {errors.confirmPassword && (
            <p className="text-red-500 text-xs">
              {errors.confirmPassword.message}
            </p>
          )}

          <button className="w-full py-3 text-white rounded-lg font-medium"
            style={{ background: "linear-gradient(90deg, #FF6B00, #6D28D9)" }}>
            Update Password
          </button>

        </form>

      </div>
    </div>
  );
};

export default ChangePassword;