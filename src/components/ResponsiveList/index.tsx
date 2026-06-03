import type { ResponsiveListProps } from "./type";

export const ResponsiveList = ({
  mobile,
  desktop,
  className = "",
}: ResponsiveListProps) => {
  return (
    <div className={`min-w-0 ${className}`.trim()}>
      <div className="md:hidden">{mobile}</div>
      <div className="hidden min-w-0 md:block">{desktop}</div>
    </div>
  );
};
