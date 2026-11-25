import { useState, type FormEvent, type ReactElement } from "react";
import { useNavigate } from "react-router";
import { login } from "../../../entities/auth";
import { ApiError } from "../../../shared/api/client";
import { FeedbackMessage } from "../../../shared/ui/feedback-message";
import { PasswordInput } from "../../../shared/ui/password-input";
import "./login-form.css";

export function AuthorizationForm(): ReactElement {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(username.trim(), password);
      navigate("/app", { replace: true });
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? `Не удалось войти: ${requestError.message}`
          : "Не удалось связаться с сервером. Проверьте подключение и повторите попытку.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <input
        className="login-form__input"
        type="text"
        placeholder="Логин"
        name="username"
        autoComplete="username"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        required
      />
      <PasswordInput
        className="login-form__password"
        inputClassName="login-form__input"
        placeholder="Пароль"
        name="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
      />
      {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}
      <button
        className="login-form__submit"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Входим..." : "Войти"}
      </button>
    </form>
  );
}
