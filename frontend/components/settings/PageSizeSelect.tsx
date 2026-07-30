"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const pageSizes = [
  "Original",
  "A4",
  "A3",
  "Letter",
  "Legal",
];

export default function PageSizeSelect({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="block font-semibold mb-2">
        Page Size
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
        {pageSizes.map((size) => (
          <option key={size}>
            {size}
          </option>
        ))}
      </select>
    </div>
  );
}