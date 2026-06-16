import { Icon } from "./Icon";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

/** Accessible -/+ quantity control. */
export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  label = "Quantity",
}: QuantityStepperProps) {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  return (
    <div
      className="inline-flex items-center rounded-full border border-line bg-surface"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={dec}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="grid h-9 w-9 place-items-center rounded-full text-content hover:bg-surface-muted disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
      >
        <Icon name="minus" size={16} />
      </button>
      <span
        className="w-9 text-center text-sm font-semibold tabular-nums"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={inc}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="grid h-9 w-9 place-items-center rounded-full text-content hover:bg-surface-muted disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
      >
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
