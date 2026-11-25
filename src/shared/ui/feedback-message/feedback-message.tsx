import type { ReactElement, ReactNode } from "react";
import "./feedback-message.css";

type FeedbackVariant = "error" | "success" | "info";

interface FeedbackMessageProps {
  variant: FeedbackVariant;
  children: ReactNode;
}

export function FeedbackMessage({
  variant,
  children,
}: FeedbackMessageProps): ReactElement {
  return (
    <p
      className={`feedback-message feedback-message--${variant}`}
      role={variant === "error" ? "alert" : "status"}
    >
      {children}
    </p>
  );
}
