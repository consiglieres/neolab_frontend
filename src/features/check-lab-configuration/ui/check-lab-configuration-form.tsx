import { useState, type ReactElement } from "react";
import { checkLabConfig } from "../../../entities/lab";
import { FeedbackMessage } from "../../../shared/ui/feedback-message";
import { isLabConfigCheckRequest } from "../model/is-lab-config-check";
import "./check-lab-configuration.css";

interface CheckLabConfigurationFormProps {
  labName: string;
}

const initialJson = `{
  "vm-name": [
    { "name": "check-name", "description": "", "output": null, "goss": null }
  ]
}`;

export function CheckLabConfigurationForm({
  labName,
}: CheckLabConfigurationFormProps): ReactElement {
  const [json, setJson] = useState(initialJson);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCheck = async (): Promise<void> => {
    setError("");
    setSuccess("");

    let value: unknown;
    try {
      value = JSON.parse(json);
    } catch (parseError) {
      setError(
        parseError instanceof Error
          ? `Некорректный JSON: ${parseError.message}`
          : "Некорректный JSON.",
      );
      return;
    }

    if (!isLabConfigCheckRequest(value)) {
      setError("Ожидается объект со списками VM-проверок (name, description, output, goss).");
      return;
    }

    setSubmitting(true);
    try {
      await checkLabConfig(labName, value);
      setSuccess(`Проверка лаборатории «${labName}» завершена.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Не удалось проверить конфигурацию.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="lab-config-check">
      <h2 className="lab-config-check__title">Проверить конфигурацию лаборатории</h2>
      <p className="lab-config-check__description">
        JSON-объект: ключи — имена VM, значения — массив проверок.
      </p>
      <textarea
        className="lab-config-check__input"
        aria-label="JSON конфигурации виртуальных машин"
        rows={8}
        value={json}
        onChange={(event) => setJson(event.target.value)}
      />
      {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}
      {success && <FeedbackMessage variant="success">{success}</FeedbackMessage>}
      <button
        className="lab-config-check__submit"
        type="button"
        disabled={submitting || !labName}
        onClick={() => void handleCheck()}
      >
        {submitting ? "Проверяем..." : "Проверить конфигурацию"}
      </button>
    </section>
  );
}
