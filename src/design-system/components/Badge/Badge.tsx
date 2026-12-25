import type { ComponentProps, ReactNode } from "react";
import styles from "./Badge.module.css";

/** Visual tones for informational badges. */
export type BadgeTone = "blue" | "rose" | "teal" | "neutral" | "green" | "amber" | "red";

export type BadgeProps = Omit<
  ComponentProps<"span">,
  "children" | "dangerouslySetInnerHTML" | "tabIndex" | "contentEditable"
> & {
  /** Color tone. Defaults to neutral. Convey the meaning in the label. */
  tone?: BadgeTone;
  /** Informational content. Keep it non-interactive and non-focusable. */
  children: ReactNode;
};

/** A non-interactive label for a status or category. */
export function Badge({ tone = "neutral", children, className, ref, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      ref={ref}
      className={[styles.badge, styles[tone], className].filter(Boolean).join(" ")}
    >
      {children}
    </span>
  );
}
