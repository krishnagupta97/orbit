import type { MobileFieldProps } from "../type";

const stopOpenNav = <E extends { stopPropagation(): void }>(e: E) => {
  e.stopPropagation();
};

export const MobileField = ({
  label,
  children,
  spanFull = false,
  interactive,
}: MobileFieldProps) => {
  const body = (
    <div className={`min-w-0 ${spanFull ? "sm:col-span-2" : ""}`}>
      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
        {label}
      </p>
      <div className="mt-1.5">{children}</div>
    </div>
  );

  if (!interactive) return body;

  return (
    <div onClick={stopOpenNav} onPointerDown={stopOpenNav} role="presentation">
      {body}
    </div>
  );
};
