import { useEffect, useState } from "react";
import Select from "react-select";
import type { StylesConfig } from "react-select";
import type { SelectorProps } from "./type";

export const Selector = <T extends string | number = string>({
  options,
  value,
  onChange,
  placeholder = "Select...",
  isDisabled = false,
  isClearable = true,
  className = "",
  minWrapperClass = "min-w-[140px]",
}: SelectorProps<T>) => {
  const [menuPortalTarget, setMenuPortalTarget] = useState<HTMLElement | null>(
    null,
  );

  useEffect(() => {
    setMenuPortalTarget(document.body);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleChange = (selected: { value: T; label: string } | null) => {
    if (onChange) {
      onChange(selected ? selected.value : (undefined as T | undefined));
    }
  };

  return (
    <div className={`${minWrapperClass} ${className}`.trim()}>
      <Select
        value={selectedOption || null}
        onChange={handleChange}
        options={options}
        placeholder={placeholder}
        isDisabled={isDisabled}
        isClearable={isClearable}
        classNamePrefix="react-select"
        menuPortalTarget={menuPortalTarget}
        menuPosition="fixed"
        styles={
          {
            control: (base: any, state: any) => ({
              ...base,
              borderColor: state.isFocused ? "#2563eb" : "#d1d5db",
              boxShadow: state.isFocused ? "0 0 0 1px #2563eb" : "none",
              cursor: state.isDisabled ? "not-allowed" : "pointer",
              "&:hover": {
                borderColor: state.isFocused ? "#2563eb" : "#9ca3af",
              },
              borderRadius: "8px",
              minHeight: "38px",
              height: "38px",
              fontSize: "14px",
            }),
            placeholder: (base: any) => ({
              ...base,
              color: "#9ca3af",
            }),
            menu: (base: any) => ({
              ...base,
              borderRadius: "8px",
              boxShadow:
                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
              zIndex: 9999,
            }),
            menuPortal: (base: any) => ({
              ...base,
              zIndex: 9999,
            }),
            option: (base: any, state: any) => ({
              ...base,
              backgroundColor: state.isSelected
                ? "#2563eb"
                : state.isFocused
                  ? "#eff6ff"
                  : "white",
              color: state.isSelected ? "white" : "#111827",
              cursor: "pointer",
              "&:hover": {
                backgroundColor: state.isSelected ? "#2563eb" : "#eff6ff",
              },
            }),
          } as StylesConfig<{ value: T; label: string }, false>
        }
      />
    </div>
  );
};
