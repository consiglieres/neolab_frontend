import type { ReactElement } from "react";
import { AuthorizationForm } from "../../features/login";
import "./authorization.css";

export default function Authorization(): ReactElement {
  return (
    <main className="login-page">
      <section className="login-page__card">
        <h1 className="login-page__brand">Neo<b className="login-page__accent">Lab</b></h1>
        <AuthorizationForm />
      </section>
    </main>
  );
}
