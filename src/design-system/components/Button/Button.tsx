import type { ReactElement, ReactNode } from "react";
import baseStyles from "../buttonBase/buttonBase.module.css";
import type { BaseButtonProps } from "../buttonBase/buttonBase.types";
import styles from "./Button.module.css";

export type ButtonProps = BaseButtonProps & {
  /** Decorative icon before the label. Must be non-interactive and non-focusable. */
  startIcon?: ReactElement;
  /** Decorative icon after the label. Must be non-interactive and non-focusable. */
  endIcon?: ReactElement;
  /**
   * Parent-controlled loading state. Omit to keep the standard layout. Pass false
   * to reserve spinner space when there is no start icon. Pass true to show
   * the spinner and block activation while keeping the button focusable
   * unless it is natively disabled. A start icon already reserves the slot.
   * Forms must also guard against duplicate submissions through other paths.
   */
  isLoading?: boolean;
  /** Provide meaningful accessible content. The decorative icons do not name the button. */
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "medium",
  startIcon,
  endIcon,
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
  const spinner = isLoading ? (
    <span
      className={startIcon ? styles.spinner : `${styles.spinner} ${styles.floatingSpinner}`}
      aria-hidden="true"
    />
  ) : null;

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
        baseStyles.button,
        baseStyles[variant],
        styles.button,
        styles[size],
        !startIcon && isLoading !== undefined && styles.reserveLoadingSpace,
        isLoading && baseStyles.loading,
        isLoading && styles.loading,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {startIcon ? (
        <span className={`${styles.iconSlot} ${styles.startIcon}`} aria-hidden="true">
          {isLoading ? spinner : startIcon}
        </span>
      ) : (
        spinner
      )}
      {children}
      {endIcon && (
        <span className={`${styles.iconSlot} ${styles.endIcon}`} aria-hidden="true">
          {endIcon}
        </span>
      )}
    </button>
  );
}
