"use client";

interface Props {
  value: number;
  onChange: (value: number) => void;
}

export default function QualitySlider({
  value,
  onChange,
}: Props) {
  return (
    <div>

      <div className="flex justify-between mb-2">
        <span className="font-semibold">
          Image Quality
        </span>

        <span>
          {value}%
        </span>
      </div>

      <input
        type="range"
        min={10}
        max={100}
        step={5}
        value={value}
        onChange={(e) =>
          onChange(Number(e.target.value))
        }
        className="w-full"
      />

    </div>
  );
}