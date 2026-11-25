import type { ReactElement, ReactNode } from "react";
import "./page-card.css";

interface PageCardProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function PageCard({
  eyebrow,
  title,
  description,
  children,
}: PageCardProps): ReactElement {
  return (
    <section className="page-card">
      <header className="page-card__heading">
        <p className="page-card__eyebrow">{eyebrow}</p>
        <h1 className="page-card__title">{title}</h1>
        <p className="page-card__description">{description}</p>
      </header>
      {children}
    </section>
  );
}
