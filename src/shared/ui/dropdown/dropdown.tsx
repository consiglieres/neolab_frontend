import type { ReactElement } from "react";

type DropdownProps = {
  options: { value: string; label: string }[],
  value: string,
  onChange: (value: string) => void
};

export const Dropdown = ({ options, value, onChange }: DropdownProps): ReactElement => (
  <select value={value} onChange={(event) => onChange(event.target.value)}>
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);