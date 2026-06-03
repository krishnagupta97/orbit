import {
  cloneElement,
  isValidElement,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactElement,
} from "react";
import { createPortal } from "react-dom";
import type { TooltipProps } from "./type";

function assignRef(node: HTMLElement | null, refProp: unknown) {
  if (typeof refProp === "function") {
    refProp(node);
  } else if (refProp && typeof refProp === "object" && "current" in refProp) {
    (refProp as React.MutableRefObject<HTMLElement | null>).current = node;
  }
}

export const Tooltip = ({
  content,
  children,
  side = "right",
}: TooltipProps) => {
  const [open, setOpen] = useState(false);
  const [tipStyle, setTipStyle] = useState<CSSProperties>({});
  const anchorRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!open || !anchorRef.current) return;
    const r = anchorRef.current.getBoundingClientRect();
    const z = 99_999;

    if (side === "right") {
      setTipStyle({
        position: "fixed",
        top: r.top + r.height / 2,
        left: r.right + 12,
        transform: "translateY(-50%)",
        zIndex: z,
        pointerEvents: "none",
      });
    } else if (side === "left") {
      setTipStyle({
        position: "fixed",
        top: r.top + r.height / 2,
        left: r.left - 8,
        transform: "translate(-100%, -50%)",
        zIndex: z,
        pointerEvents: "none",
      });
    } else if (side === "top") {
      setTipStyle({
        position: "fixed",
        top: r.top - 8,
        left: r.left + r.width / 2,
        transform: "translate(-50%, -100%)",
        zIndex: z,
        pointerEvents: "none",
      });
    } else {
      setTipStyle({
        position: "fixed",
        top: r.bottom + 8,
        left: r.left + r.width / 2,
        transform: "translate(-50%, 0)",
        zIndex: z,
        pointerEvents: "none",
      });
    }
  }, [open, side]);

  const trigger = isValidElement(children)
    ? cloneElement(
        children as ReactElement<Record<string, unknown>>,
        {
          ref: (node: HTMLElement | null) => {
            anchorRef.current = node;
            assignRef(
              node,
              (children as ReactElement<{ ref?: unknown }>).props.ref,
            );
          },
          onMouseEnter: (e: MouseEvent<HTMLElement>) => {
            (
              children as ReactElement<{
                onMouseEnter?: (ev: MouseEvent<HTMLElement>) => void;
              }>
            ).props.onMouseEnter?.(e);
            setOpen(true);
          },
          onMouseLeave: (e: MouseEvent<HTMLElement>) => {
            (
              children as ReactElement<{
                onMouseLeave?: (ev: MouseEvent<HTMLElement>) => void;
              }>
            ).props.onMouseLeave?.(e);
            setOpen(false);
          },
        } as Record<string, unknown>,
      )
    : children;

  return (
    <>
      <div className="flex w-full justify-center">{trigger}</div>
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <span
            role="tooltip"
            style={tipStyle}
            className="whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xl"
          >
            {content}
          </span>,
          document.body,
        )}
    </>
  );
};
