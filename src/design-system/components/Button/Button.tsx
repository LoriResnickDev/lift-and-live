import type { ComponentProps, ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonProps = Omit<ComponentProps<"button">, "children" | "dangerouslySetInnerHTML"> & {
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "medium",
  type = "button",
  className,
  children,
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      className={[styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ")}
    >
      {children}
    </button>
  );
}
