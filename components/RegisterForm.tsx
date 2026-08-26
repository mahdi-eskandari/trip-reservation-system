"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";

type RegisterInputs = {
  name: string;
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
};

const inputClassName =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:ring-4";

const helperText = {
  name: {
    required: "name is required.",
    minLength: "name must be at least 3 characters.",
    maxLength: "name cannot be more than 20 characters.",
    pattern: "Use only letters, numbers, and underscore.",
  },

  email: {
    required: "Email is required.",
    pattern: "Enter a valid email address.",
  },

  otp: {
    required: "Verification code is required.",
    pattern: "Verification code must contain 5 digits.",
    validate: "Invalid verification code.",
  },

  password: {
    required: "Password is required.",
    minLength: "Password must be at least 6 characters.",
    maxLength: "Password cannot be more than 50 characters.",
  },

  confirmPassword: {
    required: "Please confirm your password.",
    validate: "Passwords do not match.",
  },
}

export default function RegisterForm() {
  const [codeSent, setCodeSent] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<RegisterInputs>({
    defaultValues: {
      name: "",
      email: "",
      otp: "",
      password: "",
      confirmPassword: "",
    },
  });



  // const onSubmit = async (data: RegisterInputs) => {
    // if (data.password !== data.confirmPassword) {
    //   setError("confirmPassword", {
    //     type: "manual",
    //     message: "Passwords do not match.",
    //   });
    //   return;
    // }

  //   setLoading(true);

  //   try {
  //     console.log("Register form data:", data);

  //     // Later:


  // const getInputStyle = (hasError: boolean) =>
  //   `${inputClassName} ${
  //     hasError
  //       ? "border-red-500 focus:border-red-500 focus:ring-red-100"
  //       : "border-gray-200 focus:border-orange-500 focus:ring-orange-100"
  //   }`;
  const onSubmit = async (data: RegisterInputs) => {
  if (data.password !== data.confirmPassword) {
      setError("confirmPassword", {
        type: "manual",
        message: "Passwords do not match.",
      });
      return;
    }
    setLoading(true)

try {
  console.log(data)

        const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      //
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);

      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
}

  return (
   <main className="flex min-h-screen items-center justify-center  px-4 py-10">
  <section className="w-full max-w-md overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl">
    {/* Top section */}
    <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-6 py-8 text-center text-white">
      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-950/30">
        🚌
      </div>

      <h1 className="text-2xl font-bold">Create your account</h1>

      <p className="mt-2 text-sm text-blue-100">
        Join RideEasy and book your next journey.
      </p>
    </div>

    {/* Form section */}
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 p-6 sm:p-8"
    >
      {/* name */}
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          name
        </label>

        <input
          id="name"
          type="text"
          placeholder="e.g. john_doe"
          autoComplete="name"
          maxLength={20}
          className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${
            errors.name
              ? "border-red-500 bg-red-50 focus:ring-4 focus:ring-red-100"
              : "border-slate-200 bg-slate-50 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
          }`}
          {...register("name", {
            required: true,
            minLength: 3,
            maxLength: 20,
            pattern: /^[a-zA-Z0-9_]+$/,
          })}
        />

        {errors.name && (
          <p className="mt-1.5 text-xs font-medium text-red-500">
            {
              helperText.name[
                errors.name.type as keyof typeof helperText.name
              ]
            }
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Email Address
        </label>

        <div className="flex gap-2">
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className={`h-12 min-w-0 flex-1 rounded-xl border px-4 text-sm outline-none transition ${
              errors.email
                ? "border-red-500 bg-red-50 focus:ring-4 focus:ring-red-100"
                : "border-slate-200 bg-slate-50 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
            }`}
            {...register("email", {
              required: true,
              pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            })}
          />

          <button
            type="button"
            // onClick={handleSendCode}
            disabled={sendingCode}
            className="h-12 shrink-0 rounded-xl bg-orange-500 px-3 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sendingCode ? "Sending..." : "Send Code"}
          </button>
        </div>

        {errors.email && (
          <p className="mt-1.5 text-xs font-medium text-red-500">
            {
              helperText.email[
                errors.email.type as keyof typeof helperText.email
              ]
            }
          </p>
        )}
      </div>

      {/* Verification Code
          اگر می‌خواهی فقط بعد Send Code دیده شود، این div را داخل:
          {codeSent && ( ... )}
          قرار بده.
      */}
      <div>
        <label
          htmlFor="otp"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Verification Code
        </label>

        <input
          id="otp"
          type="text"
          inputMode="numeric"
          maxLength={5}
          placeholder="Enter verification code"
          autoComplete="one-time-code"
          className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${
            errors.otp
              ? "border-red-500 bg-red-50 focus:ring-4 focus:ring-red-100"
              : "border-slate-200 bg-slate-50 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
          }`}
          {...register("otp", {
            required: true,
            pattern: /^\d{5}$/,
          })}
        />

        {errors.otp && (
          <p className="mt-1.5 text-xs font-medium text-red-500">
            {
              helperText.otp[
                errors.otp.type as keyof typeof helperText.otp
              ]
            }
          </p>
        )}

        <p className="mt-1.5 text-xs text-blue-600">
          Demo mode: use code <span className="font-bold">12345</span>.
        </p>
      </div>

      {/* Password */}
      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Password
        </label>

        <input
          id="password"
          type="password"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          maxLength={50}
          className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${
            errors.password
              ? "border-red-500 bg-red-50 focus:ring-4 focus:ring-red-100"
              : "border-slate-200 bg-slate-50 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
          }`}
          {...register("password", {
            required: true,
            minLength: 6,
            maxLength: 50,
          })}
        />

        {errors.password && (
          <p className="mt-1.5 text-xs font-medium text-red-500">
            {
              helperText.password[
                errors.password.type as keyof typeof helperText.password
              ]
            }
          </p>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label
          htmlFor="confirmPassword"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Confirm Password
        </label>

        <input
          id="confirmPassword"
          type="password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          maxLength={50}
          className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${
            errors.confirmPassword
              ? "border-red-500 bg-red-50 focus:ring-4 focus:ring-red-100"
              : "border-slate-200 bg-slate-50 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
          }`}
          {...register("confirmPassword", {
            required: true,
            validate: (value) => value === getValues("password"),
          })}
        />

        {errors.confirmPassword && (
          <p className="mt-1.5 text-xs font-medium text-red-500">
            {
              helperText.confirmPassword[
                errors.confirmPassword.type as keyof typeof helperText.confirmPassword
              ]
            }
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-700 to-blue-900 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:from-blue-800 hover:to-blue-950"
      >
        Create Account
      </button>
    </form>

    <div className="border-t border-slate-100 px-6 py-5 text-center text-sm text-slate-500">
      Already have an account?{" "}
      <Link
        href="/login"
        className="font-bold text-orange-500 transition hover:text-orange-600"
      >
        Login
      </Link>
    </div>
  </section>
</main>

  );
}
