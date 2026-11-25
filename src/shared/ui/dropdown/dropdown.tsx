import type { ReactElement } from "react";
import "./dropdown.css";

type DropdownProps = {
  id?: string,
  options: { value: string; label: string }[],
  value: string,
  onChange: (value: string) => void,
  className?: string,
};

export const Dropdown = ({ id, options, value, onChange, className }: DropdownProps): ReactElement => (
  <select
    className={["dropdown", className].filter(Boolean).join(" ")}
    id={id}
    value={value}
    onChange={(event) => onChange(event.target.value)}
  >
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);