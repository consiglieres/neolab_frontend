import type { ReactElement } from "react";
import { useNavigate } from "react-router";
import { clearSession } from "../../entities/auth";
import "./header.css";
import { Logo } from "../../shared/ui/logo";
import { LinkHeader } from "../../shared/ui/links";

export const Header = (): ReactElement => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <Logo />
      <nav className="header__nav" aria-label="Основная навигация">
        <LinkHeader name="Студенты" link="/app" />
        <LinkHeader name="Создать лабораторию" link="/app/form/configurations" />
        <LinkHeader name="Развернуть лабораторию" link="/app/form/stands" />
        <LinkHeader name="Создать группу" link="/app/form/group" />
        <button
          className="header__logout"
          type="button"
          onClick={() => {
            clearSession();
            navigate("/", { replace: true });
          }}
        >
          Выйти
        </button>
      </nav>
    </header>
  );
};