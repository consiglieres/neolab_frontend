import { useEffect, useMemo, useState, type ReactElement } from "react";
import { Link } from "react-router";
import { getStudentLabs, type StudentLabRecord } from "../../entities/student";
import { ApiError } from "../../shared/api/client";
import { Dropdown } from "../../shared/ui/dropdown";
import { FeedbackMessage } from "../../shared/ui/feedback-message";
import { StudentLabsList } from "../../widgets/student-labs-list";
import "./listStudents.css";

type ViewMode = "students" | "groups";

export const ListStudents = (): ReactElement => {
  const [records, setRecords] = useState<StudentLabRecord[]>([]);
  const [availableGroups, setAvailableGroups] = useState<string[]>([]);
  const [availableLabs, setAvailableLabs] = useState<string[]>([]);
  const [view, setView] = useState<ViewMode>("students");
  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [selectedLab, setSelectedLab] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getStudentLabs({
      group: selectedGroup || undefined,
      labName: selectedLab || undefined,
    })
      .then((items) => {
        if (!active) return;
        setRecords(items);
        if (!selectedGroup && !selectedLab) {
          setAvailableGroups([...new Set(items.map((record) => record.group))].sort());
          setAvailableLabs([...new Set(items.map((record) => record.name))].sort());
        }
      })
      .catch((requestError: unknown) => {
        if (active) setError(
          requestError instanceof ApiError
            ? requestError.message
            : "Не удалось загрузить список студентов.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedGroup, selectedLab]);

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return records.filter((record) =>
      !query ||
      [
        record.student.fullName,
        record.student.studentId,
        record.student.universityGroup,
        record.group,
        record.name,
      ].some((value) => value.toLocaleLowerCase().includes(query)),
    );
  }, [records, search]);

  const handleGroupChange = (value: string): void => {
    setError("");
    setLoading(true);
    setSelectedGroup(value);
  };
  const handleLabChange = (value: string): void => {
    setError("");
    setLoading(true);
    setSelectedLab(value);
  };

  return (
    <section className="list-students">
      <div className="list-students__heading">
        <div>
          <p className="list-students__eyebrow">Управление обучением</p>
          <h1>Студенты и группы</h1>
          <p className="list-students__description">
            Результаты проверок и состояние лабораторных стендов.
          </p>
        </div>
        <div className="finder">
          <div className="finder__student">
            <input
              className="finder__input"
              type="search"
              placeholder="Поиск студента или команды..."
              autoComplete="off"
              name="studentSearch"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <Dropdown
              options={[
                { value: "students", label: "Студенты" },
                { value: "groups", label: "Группы" },
              ]}
              value={view}
              onChange={(value) => {
                if (value === "students" || value === "groups") setView(value);
              }}
            />
          </div>
          <div className="finder__student">
            <Dropdown
              options={[
                { value: "", label: "Все группы" },
                ...availableGroups.map((group) => ({ value: group, label: group })),
              ]}
              value={selectedGroup}
              onChange={handleGroupChange}
            />
            <Dropdown
              options={[
                { value: "", label: "Все лаборатории" },
                ...availableLabs.map((lab) => ({ value: lab, label: lab })),
              ]}
              value={selectedLab}
              onChange={handleLabChange}
            />
          </div>
        </div>
      </div>

      <div className="list-students__actions">
        <Link className="list-students__add" to="/app/students/new">
          Проверить стенды студента
        </Link>
      </div>

      {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}
      {loading ? (
        <p className="list-students__status">Загружаем данные...</p>
      ) : (
        <StudentLabsList records={filteredRecords} view={view} />
      )}
    </section>
  );
};
