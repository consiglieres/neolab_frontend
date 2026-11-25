import { useEffect, useState, type FormEvent, type ReactElement } from "react";
import { Link } from "react-router";
import { getGroup, getGroups, type StudyGroup, type StudyGroupDetails } from "../../../entities/group";
import { getLabs, type Lab } from "../../../entities/lab";
import { deployLab, getOperation, type Operation } from "../../../entities/operation";
import { ApiError } from "../../../shared/api/client";
import { Dropdown } from "../../../shared/ui/dropdown";
import { FeedbackMessage } from "../../../shared/ui/feedback-message";
import "./deploy-lab.css";

const delay = (milliseconds: number): Promise<void> =>
  new Promise((resolve) => window.setTimeout(resolve, milliseconds));

interface DeployLabFormProps {
  labName: string;
  onLabChange: (labName: string) => void;
}

export const DeployLabForm = ({
  labName,
  onLabChange,
}: DeployLabFormProps): ReactElement => {
  const [labs, setLabs] = useState<Lab[]>([]);
  const [groups, setGroups] = useState<StudyGroup[]>([]);
  const [groupName, setGroupName] = useState("");
  const [groupInfo, setGroupInfo] = useState<{
    name: string;
    students: StudyGroupDetails["students"];
  } | null>(null);
  const [operation, setOperation] = useState<Operation | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getLabs(), getGroups()])
      .then(([availableLabs, availableGroups]) => {
        if (!active) return;
        setLabs(availableLabs);
        setGroups(availableGroups);
      })
      .catch((requestError: unknown) => {
        if (active) setError(
          requestError instanceof Error ? requestError.message : "Не удалось загрузить данные.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!groupName) return;
    getGroup(groupName)
      .then((group) => {
        if (active) setGroupInfo({ name: group.name, students: group.students ?? [] });
      })
      .catch((requestError: unknown) => {
        if (active) setError(
          requestError instanceof Error ? requestError.message : "Не удалось загрузить состав группы.",
        );
      });
    return () => {
      active = false;
    };
  }, [groupName]);

  const handleGroupChange = (value: string): void => {
    setError("");
    setGroupName(value);
  };

  const handleLabChange = (value: string): void => {
    setError("");
    onLabChange(value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setError("");
    setOperation(null);
    setSubmitting(true);
    try {
      let current = await deployLab(groupName, labName);
      setOperation(current);
      const deadline = Date.now() + 120_000;
      while (current.status.toLowerCase() === "pending" && Date.now() < deadline) {
        await delay(2000);
        current = await getOperation(current.operationId);
        setOperation(current);
      }
      if (current.status.toLowerCase() === "pending") {
        setError(`Операция ${current.operationId} всё ещё выполняется. Обновите страницу позже, чтобы проверить статус.`);
      }
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Не удалось развернуть лабораторию. Проверьте подключение и повторите попытку.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="deploy-lab">
      <form className="deploy-lab-form" onSubmit={(event) => void handleSubmit(event)}>
        <div className="deploy-lab-form__field">
          <label htmlFor="deploy-lab">Лаборатория</label>
          <Dropdown
            id="deploy-lab"
            options={[
              { value: "", label: loading ? "Загрузка лабораторий..." : "Выберите лабораторию" },
              ...labs.map((lab) => ({ value: lab.name, label: lab.name })),
            ]}
            value={labName}
            onChange={handleLabChange}
          />
        </div>

        <div className="deploy-lab-form__field">
          <label htmlFor="deploy-group">Учебная группа</label>
          <Dropdown
            id="deploy-group"
            options={[
              { value: "", label: loading ? "Загрузка групп..." : "Выберите группу" },
              ...groups.map((group) => ({ value: group.name, label: group.name })),
            ]}
            value={groupName}
            onChange={handleGroupChange}
          />
        </div>
        {groupInfo?.name === groupName && groupInfo.students && groupInfo.students.length > 0 && (
          <p className="deploy-lab__hint">
            В группе студентов: {groupInfo.students.map((student) => student.fullName).join(", ")}
          </p>
        )}

        {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}
        <div className="deploy-lab-form__actions">
          <button
            className="deploy-lab-form__submit"
            type="submit"
            disabled={loading || submitting || !labName || !groupName}
          >
            {submitting ? "Операция выполняется..." : "Развернуть лабораторию"}
          </button>
        </div>
      </form>

      {labs.length === 0 && !loading && (
        <p className="deploy-lab__hint">Сначала <Link to="/app/form/configurations">создайте лабораторию</Link>.</p>
      )}
      {groups.length === 0 && !loading && (
        <p className="deploy-lab__hint">Сначала <Link to="/app/form/group">создайте учебную группу</Link>.</p>
      )}
      {operation && (
        <section className="deploy-lab__operation" aria-live="polite">
          <h2>Операция {operation.status}</h2>
          <p>ID операции: {operation.operationId}</p>
          {operation.succeeded && operation.succeeded.length > 0 && (
            <p>Успешно: {operation.succeeded.join(", ")}</p>
          )}
          {operation.failed && operation.failed.length > 0 && (
            <ul>
              {operation.failed.map((item, index) => (
                <li key={`${item.subject}-${index}`}>{item.subject}: {item.reason}</li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
};
