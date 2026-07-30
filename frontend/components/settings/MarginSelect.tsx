"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const margins = [
  "None",
  "Small",
  "Medium",
  "Large",
];

export default function MarginSelect({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="block font-semibold mb-2">
        Margins
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          rounded-lg
          border
          p-3
          outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      >
        {margins.map((margin) => (
          <option key={margin}>
            {margin}
          </option>
        ))}
      </select>
    </div>
  );
}