import type { ComponentProps, ReactNode } from "react";
import styles from "./Chip.module.css";

export type ChipProps = Omit<
  ComponentProps<"span">,
  "children" | "dangerouslySetInnerHTML" | "tabIndex" | "contentEditable"
> & {
  /** Informational content. Keep it non-interactive and non-focusable. */
  children: ReactNode;
};

/** A non-interactive label for a topic or category. */
export function Chip({ children, className, ref, ...props }: ChipProps) {
  return (
    <span {...props} ref={ref} className={[styles.chip, className].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
}
