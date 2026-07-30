"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const options = [
  "Portrait",
  "Landscape",
  "Auto",
];

export default function OrientationSelect({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="block font-semibold mb-2">
        Orientation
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
        {options.map((item) => (
          <option key={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}