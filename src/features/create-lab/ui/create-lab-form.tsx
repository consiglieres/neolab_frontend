import { useEffect, useState, type FormEvent, type ReactElement } from "react";
import { Link } from "react-router";
import { createLab, type LabCreateRequest } from "../../../entities/lab";
import { getPool, getPools, type Pool } from "../../../entities/pool";
import { ApiError } from "../../../shared/api/client";
import { Dropdown } from "../../../shared/ui/dropdown";
import { FeedbackMessage } from "../../../shared/ui/feedback-message";
import "./create-lab.css";

export const CreateLabForm = (): ReactElement => {
  const [pools, setPools] = useState<string[]>([]);
  const [pool, setPool] = useState<Pool | null>(null);
  const [poolId, setPoolId] = useState("");
  const [labName, setLabName] = useState("");
  const [description, setDescription] = useState("");
  const [userRoles, setUserRoles] = useState("");
  const [watcherRoles, setWatcherRoles] = useState("");
  const [selectedTemplates, setSelectedTemplates] = useState<Set<number>>(new Set());
  const [netChangeRequirements, setNetChangeRequirements] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [loadingPool, setLoadingPool] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);

  useEffect(() => {
    let active = true;
    getPools()
      .then((items) => {
        if (active) setPools(items);
      })
      .catch((requestError: unknown) => {
        if (active) setError(
          requestError instanceof Error ? requestError.message : "Не удалось загрузить пулы.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handlePoolChange = async (value: string): Promise<void> => {
    setPoolId(value);
    setPool(null);
    setSelectedTemplates(new Set());
    setError("");
    if (!value) return;
    setLoadingPool(true);
    try {
      setPool(await getPool(value));
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : "Не удалось загрузить пул.",
      );
    } finally {
      setLoadingPool(false);
    }
  };

  const toggleTemplate = (id: number, checked: boolean): void => {
    setSelectedTemplates((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setError("");
    setCreated(false);
    const templates = pool?.vms
      .filter((vm) => vm.isTemplate && selectedTemplates.has(vm.id))
      .map((vm) => ({
        id: vm.id,
        nets: vm.nets.map((net, index) => ({
          parameters: net.parameters,
          mustBeChanged: netChangeRequirements[`${vm.id}:${index}`] ?? true,
        })),
      })) ?? [];

    if (!pool || templates.length === 0) {
      setError("Выберите пул и хотя бы один шаблон виртуальной машины.");
      return;
    }

    const request: LabCreateRequest = {
      name: labName.trim(),
      poolId,
      description: description.trim(),
      permissions: {
        userRoles: userRoles.split(",").map((role) => role.trim()).filter(Boolean),
        watcherRoles: watcherRoles.split(",").map((role) => role.trim()).filter(Boolean),
      },
      templates,
    };

    setSubmitting(true);
    try {
      await createLab(request);
      setCreated(true);
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Не удалось создать лабораторию. Проверьте подключение и повторите попытку.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="create-lab">
      <form className="create-lab-form" onSubmit={(event) => void handleSubmit(event)}>
        <div className="create-lab-form__field">
          <label htmlFor="lab-name">Название лаборатории</label>
          <input
            id="lab-name"
            type="text"
            value={labName}
            onChange={(event) => setLabName(event.target.value)}
            required
          />
        </div>

        <div className="create-lab-form__field">
          <label htmlFor="lab-description">Описание</label>
          <input
            id="lab-description"
            type="text"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <div className="create-lab-form__field">
          <label htmlFor="pool-select">Пул</label>
          <Dropdown
            id="pool-select"
            options={[
              { value: "", label: loading ? "Загрузка пулов..." : "Выберите пул" },
              ...pools.map((id) => ({ value: id, label: id })),
            ]}
            value={poolId}
            onChange={(value) => void handlePoolChange(value)}
          />
        </div>

        {loadingPool && <p role="status">Загружаем виртуальные машины...</p>}
        {pool && (
          <section className="create-lab-form__machines">
            <h2>Шаблоны виртуальных машин</h2>
            {pool.vms.filter((vm) => vm.isTemplate).map((vm) => (
              <div className="create-lab-form__template" key={vm.id}>
                <label className="create-lab-form__checkbox">
                  <input
                    type="checkbox"
                    checked={selectedTemplates.has(vm.id)}
                    onChange={(event) => toggleTemplate(vm.id, event.target.checked)}
                  />
                  <span>VM {vm.id} · {vm.node} · сетей: {vm.nets.length}</span>
                </label>
                {selectedTemplates.has(vm.id) && vm.nets.map((_, index) => {
                  const key = `${vm.id}:${index}`;
                  return (
                    <label className="create-lab-form__checkbox create-lab-form__net" key={key}>
                      <input
                        type="checkbox"
                        checked={netChangeRequirements[key] ?? true}
                        onChange={(event) =>
                          setNetChangeRequirements((current) => ({
                            ...current,
                            [key]: event.target.checked,
                          }))
                        }
                      />
                      <span>Сеть {index + 1}: параметры необходимо изменить</span>
                    </label>
                  );
                })}
              </div>
            ))}
            {pool.vms.every((vm) => !vm.isTemplate) && (
              <p className="create-lab-form__empty">В выбранном пуле нет шаблонов.</p>
            )}
          </section>
        )}

        <div className="create-lab-form__field">
          <label htmlFor="user-roles">Роли пользователей (через запятую)</label>
          <input id="user-roles" type="text" value={userRoles} onChange={(event) => setUserRoles(event.target.value)} />
        </div>
        <div className="create-lab-form__field">
          <label htmlFor="watcher-roles">Роли наблюдателей (через запятую)</label>
          <input id="watcher-roles" type="text" value={watcherRoles} onChange={(event) => setWatcherRoles(event.target.value)} />
        </div>

        {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}
        <div className="create-lab-form__actions">
          <button
            className="create-lab-form__submit"
            type="submit"
            disabled={submitting || !pool || selectedTemplates.size === 0}
          >
            {submitting ? "Создаём..." : "Создать лабораторию"}
          </button>
        </div>
      </form>

      {created && (
        <p className="create-lab__confirmation" role="status">
          Лаборатория «{labName.trim()}» создана. <Link to="/app/form/stands">Перейти к развертыванию</Link>
        </p>
      )}
    </div>
  );
};
