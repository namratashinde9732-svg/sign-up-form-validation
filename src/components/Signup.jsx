import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const schema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "Minimum 3 characters"),

  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),

  password: yup
    .string()
    .required("Password required")
    .min(8, "Minimum 8 characters")
    .matches(/[A-Z]/, "One uppercase required")
    .matches(/[a-z]/, "One lowercase required")
    .matches(/[0-9]/, "One number required")
    .matches(/[!@#$%^&*]/, "One special character required"),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password"),
});

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const submit = (data) => {
    alert("Signup Successful");
    console.log(data);
    reset();
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-5">

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">

        <h1 className="text-4xl font-bold text-center text-indigo-600">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Welcome Back
        </p>

        <form
          onSubmit={handleSubmit(submit)}
          className="mt-8 space-y-5"
        >

          {/* Name */}

          <div>

            <label className="font-semibold">
              Full Name
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-3">

              <FaUser className="text-gray-500"/>

              <input
                {...register("name")}
                placeholder="Enter Name"
                className="w-full p-3 outline-none"
              />

            </div>

            <p className="text-red-500 text-sm">
              {errors.name?.message}
            </p>

          </div>

          {/* Email */}

          <div>

            <label className="font-semibold">
              Email
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-3">

              <FaEnvelope className="text-gray-500"/>

              <input
                {...register("email")}
                placeholder="Enter Email"
                className="w-full p-3 outline-none"
              />

            </div>

            <p className="text-red-500 text-sm">
              {errors.email?.message}
            </p>

          </div>

          {/* Password */}

          <div>

            <label className="font-semibold">
              Password
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-3">

              <FaLock className="text-gray-500"/>

              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="Password"
                className="w-full p-3 outline-none"
              />

              {showPassword ? (
                <FaEyeSlash
                  className="cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <FaEye
                  className="cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}

            </div>

            <p className="text-red-500 text-sm">
              {errors.password?.message}
            </p>

          </div>

          {/* Confirm */}

          <div>

            <label className="font-semibold">
              Confirm Password
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-3">

              <FaLock className="text-gray-500"/>

              <input
                type={showPassword ? "text" : "password"}
                {...register("confirmPassword")}
                placeholder="Confirm Password"
                className="w-full p-3 outline-none"
              />

            </div>

            <p className="text-red-500 text-sm">
              {errors.confirmPassword?.message}
            </p>

          </div>

          <button
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold transition"
          >
            Sign Up
          </button>

        </form>

      </div>

    </div>
  );
}