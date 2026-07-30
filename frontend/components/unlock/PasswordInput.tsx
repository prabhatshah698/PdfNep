"use client";

import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";

interface Props {
  password: string;
  setPassword: (value: string) => void;
}

export default function PasswordInput({
  password,
  setPassword,
}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mt-10 bg-white rounded-2xl border shadow p-8">

      <h2 className="text-2xl font-bold flex items-center gap-2">
        <Lock className="text-red-500" />
        Enter Password
      </h2>

      <p className="text-gray-500 mt-2">
        Enter the password used to protect this PDF.
      </p>

      <div className="mt-8">

        <label className="block font-semibold mb-2">
          PDF Password
        </label>

        <div className="relative">

          <input
            type={showPassword ? "text" : "password"}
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
              setShowPassword(!showPassword)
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

    </div>
  );
}