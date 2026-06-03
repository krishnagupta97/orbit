import type { EmptyNoteProps } from "../type";

export const EmptyNote = ({ children }: EmptyNoteProps) => (
  <span className="text-slate-500 italic text-sm">{children}</span>
);
