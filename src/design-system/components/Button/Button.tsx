import type { ComponentProps, ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonProps = Omit<ComponentProps<"button">, "children" | "dangerouslySetInnerHTML"> & {
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  /**
   * Parent-controlled loading state. Omit to keep the standard layout. Pass false
   * to reserve spinner space, or true to show the spinner and block activation
   * while keeping the button focusable unless it is natively disabled.
   * Forms must also guard against duplicate submissions through other paths.
   */
  isLoading?: boolean;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "medium",
  isLoading,
  type = "button",
  className,
  children,
  ref,
  onClickCapture,
  "aria-disabled": ariaDisabled,
  "aria-busy": ariaBusy,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      aria-disabled={isLoading ? true : ariaDisabled}
      aria-busy={isLoading ? true : ariaBusy}
      onClickCapture={
        isLoading
          ? (event) => {
              event.preventDefault();
              event.stopPropagation();
            }
          : onClickCapture
      }
      className={[
        styles.button,
        styles[variant],
        styles[size],
        isLoading !== undefined && styles.reserveLoadingSpace,
        isLoading && styles.loading,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {isLoading && <span className={styles.spinner} aria-hidden="true" />}
      {children}
    </button>
  );
}
