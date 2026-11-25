import type { ReactElement } from "react";
import "./dropdowninput.css";

interface DropdownInputProps {
  placeholder: string;
  options: { value: string; label: string }[];
  value: string;
  searchValue: string;
  disabled?: boolean;
  onSearchChange: (value: string) => void;
  onChange: (value: string) => void;
}

export const DropdownInput = ({
  placeholder,
  options,
  value,
  searchValue,
  disabled = false,
  onSearchChange,
  onChange,
}: DropdownInputProps): ReactElement => {
  const filteredOptions = options.filter((option) =>
    option.label.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase()),
  );

  return (
    <div className="dropdown-input">
      <input
        className="dropdown-input__search"
        type="text"
        placeholder={placeholder}
        value={searchValue}
        onChange={(event) => onSearchChange(event.target.value)}
        disabled={disabled}
        aria-label={placeholder}
        aria-autocomplete="list"
      />

      {!disabled && (
        <div className="dropdown-input__options">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <button
                className="dropdown-input__option"
                type="button"
                key={option.value}
                onClick={() => onChange(option.value)}
                aria-pressed={value === option.value}
              >
                {option.label}
              </button>
            ))
          ) : (
            <p className="dropdown-input__empty">Совпадений не найдено</p>
          )}
        </div>
      )}
    </div>
  );
};