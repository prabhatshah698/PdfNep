"use client";

import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";

interface Props {
  password: string;
  confirmPassword: string;

  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
}

export default function PasswordInput({
  password,
  confirmPassword,
  setPassword,
  setConfirmPassword,
}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const passwordsMatch =
    confirmPassword.length === 0 ||
    password === confirmPassword;

  return (
    <div className="mt-10 bg-white rounded-2xl shadow border p-8">

      <h2 className="text-2xl font-bold flex items-center gap-2">
        <Lock className="text-red-500" />
        Protect PDF
      </h2>

      <p className="text-gray-500 mt-2">
        Set a password to encrypt your PDF document.
      </p>

      {/* Password */}

      <div className="mt-8">

        <label className="block font-semibold mb-2">
          Password
        </label>

        <div className="relative">

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            placeholder="Enter password"
            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
              pr-12
              outline-none
              focus:ring-2
              focus:ring-red-500
            "
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            className="
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              text-gray-500
            "
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>

        </div>

      </div>

      {/* Confirm Password */}

      <div className="mt-6">

        <label className="block font-semibold mb-2">
          Confirm Password
        </label>

        <div className="relative">

          <input
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            placeholder="Confirm password"
            className={`
              w-full
              border
              rounded-xl
              px-4
              py-3
              pr-12
              outline-none
              focus:ring-2
              ${
                passwordsMatch
                  ? "focus:ring-red-500"
                  : "border-red-500 focus:ring-red-500"
              }
            `}
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(
                !showConfirmPassword
              )
            }
            className="
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              text-gray-500
            "
          >
            {showConfirmPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>

        </div>

        {!passwordsMatch && (
          <p className="text-red-500 text-sm mt-2">
            Passwords do not match.
          </p>
        )}

      </div>

      <div className="mt-8 rounded-xl bg-red-50 border border-red-200 p-4">

        <h3 className="font-semibold text-red-600">
          Security Tips
        </h3>

        <ul className="mt-2 text-sm text-gray-600 list-disc ml-5 space-y-1">
          <li>Use at least 8 characters.</li>
          <li>Include uppercase and lowercase letters.</li>
          <li>Add numbers and special characters.</li>
          <li>Don't share your password publicly.</li>
        </ul>

      </div>

    </div>
  );
}