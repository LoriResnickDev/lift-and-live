import type { ComponentProps, ReactNode } from "react";
import styles from "./Card.module.css";

export type CardProps = Omit<ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  /** Content and layout supplied by the consumer. Interactive children are supported. */
  children: ReactNode;
};

/** A domain-independent visual container for related content. */
export function Card({ children, className, ref, ...props }: CardProps) {
  return (
    <div {...props} ref={ref} className={[styles.card, className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
