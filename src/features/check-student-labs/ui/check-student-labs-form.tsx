import { useState, type FormEvent, type ReactElement } from "react";
import { checkStudentLabs } from "../../../entities/student";
import { ApiError } from "../../../shared/api/client";
import { FeedbackMessage } from "../../../shared/ui/feedback-message";
import { PasswordInput } from "../../../shared/ui/password-input";
import "./check-student-labs.css";

type CheckResult = Awaited<ReturnType<typeof checkStudentLabs>>[number];

export const CheckStudentLabsForm = (): ReactElement => {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [results, setResults] = useState<CheckResult[] | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setError("");
    setResults(null);
    setSubmitting(true);
    try {
      setResults(await checkStudentLabs(login.trim(), password));
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Не удалось выполнить проверку. Проверьте подключение и повторите попытку.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="check-student-labs">
      <form className="check-student-labs-form" onSubmit={(event) => void handleSubmit(event)}>
        <div className="check-student-labs-form__field">
          <label htmlFor="student-login">Логин студента</label>
          <input
            id="student-login"
            type="text"
            autoComplete="username"
            value={login}
            onChange={(event) => setLogin(event.target.value)}
            required
          />
        </div>
        <div className="check-student-labs-form__field">
          <label htmlFor="student-password">Пароль студента</label>
          <PasswordInput
            id="student-password"
            autoComplete="current-password"
            value={password}
            inputClassName="check-student-labs-form__password-input"
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
        {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}
        <div className="check-student-labs-form__actions">
          <button className="check-student-labs-form__submit" type="submit" disabled={submitting}>
            {submitting ? "Проверяем..." : "Запустить проверку"}
          </button>
        </div>
      </form>

      {results && (
        <section className="check-student-labs__results" aria-live="polite">
          <h2>Результаты проверки</h2>
          {results.length === 0 && <p>Для студента не найдены назначенные лаборатории.</p>}
          {results.map((result, index) => (
            <article key={`${result.labName}-${result.standName}-${index}`}>
              <h3>{result.labName} — {result.standName}</h3>
              <p>Баллы: {result.score}</p>
              {result.error && <p role="alert">{result.error}</p>}
              {result.report != null && (
                <pre>{typeof result.report === "string" ? result.report : JSON.stringify(result.report, null, 2)}</pre>
              )}
            </article>
          ))}
        </section>
      )}
    </div>
  );
};
