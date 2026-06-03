import { useEffect, useMemo, useState } from "react";
import CreatableSelect from "react-select/creatable";
import type { StylesConfig } from "react-select";
import type { SingleValue } from "react-select";

export const DEFAULT_DIAL_CODE = "+974";

const PRESET_DIAL = [
  { value: "+971", label: "+971" },
  { value: "+974", label: "+974" },
  { value: "+91", label: "+91" },
] as const;

export function normalizeDialCode(input: string): string {
  const t = input.replace(/\s/g, "");
  if (!t) return "";
  return t.startsWith("+") ? t : `+${t}`;
}

type DialOption = { value: string; label: string };

const orbitSelectStyles: StylesConfig<DialOption, false> = {
  control: (base, state) => ({
    ...base,
    borderColor: state.isFocused ? "#2563eb" : "#cbd5e1",
    boxShadow: state.isFocused ? "0 0 0 2px rgba(37, 99, 235, 0.2)" : "none",
    cursor: state.isDisabled ? "not-allowed" : "pointer",
    "&:hover": {
      borderColor: state.isFocused ? "#2563eb" : "#94a3b8",
    },
    borderRadius: "12px",
    minHeight: "42px",
    fontSize: "14px",
    backgroundColor: "white",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#94a3b8",
  }),
  menu: (base) => ({
    ...base,
    borderRadius: "12px",
    boxShadow:
      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    zIndex: 9999,
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 9999,
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#2563eb"
      : state.isFocused
        ? "#eff6ff"
        : "white",
    color: state.isSelected ? "white" : "#0f172a",
    cursor: "pointer",
  }),
};

export const DialCodeCreatable = ({
  id,
  value,
  onChange,
  disabled,
}: {
  id?: string;
  value: string | undefined;
  onChange: (dial: string) => void;
  disabled?: boolean;
}) => {
  const [menuPortalTarget, setMenuPortalTarget] = useState<HTMLElement | null>(
    null,
  );

  useEffect(() => {
    setMenuPortalTarget(document.body);
  }, []);

  const normalized =
    normalizeDialCode(String(value ?? "").trim()) || DEFAULT_DIAL_CODE;

  const selectedOption: DialOption = useMemo(() => {
    const preset = PRESET_DIAL.find((o) => o.value === normalized);
    if (preset) return { value: preset.value, label: preset.label };
    return { value: normalized, label: normalized };
  }, [normalized]);

  const handleChange = (opt: SingleValue<DialOption>) => {
    if (!opt) return;
    onChange(
      normalizeDialCode(String(opt.value)) || DEFAULT_DIAL_CODE,
    );
  };

  return (
    <div className="min-w-0 shrink-0 sm:min-w-[5.5rem]">
      <CreatableSelect<DialOption, false>
        inputId={id}
        instanceId={id ?? "dial-creatable"}
        options={[...PRESET_DIAL]}
        value={selectedOption}
        onChange={handleChange}
        isDisabled={disabled}
        isClearable={false}
        formatCreateLabel={(input) =>
          `Use ${normalizeDialCode(input) || "…"}`
        }
        isValidNewOption={(input) => normalizeDialCode(input).length >= 2}
        placeholder={DEFAULT_DIAL_CODE}
        classNamePrefix="react-select"
        menuPortalTarget={menuPortalTarget ?? undefined}
        menuPosition="fixed"
        styles={orbitSelectStyles}
      />
    </div>
  );
};
