import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactElement } from "react";
import { Link } from "react-router";
import { createGroup, type CreateGroupResponse } from "../../../entities/group";
import { createTeacher, getTeachers, type CreatedTeacher, type Teacher } from "../../../entities/teacher";
import { ApiError } from "../../../shared/api/client";
import { DropdownInput } from "../../../shared/ui/dropdown";
import { FeedbackMessage } from "../../../shared/ui/feedback-message";
import "./form-group.css";

export const CreateStudyGroupForm = (): ReactElement => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [teacherSearch, setTeacherSearch] = useState("");
  const [teacherLogin, setTeacherLogin] = useState("");
  const [newTeacherName, setNewTeacherName] = useState("");
  const [teacherCredentials, setTeacherCredentials] = useState<CreatedTeacher | null>(null);
  const [groupName, setGroupName] = useState("");
  const [studentsText, setStudentsText] = useState("");
  const [loadingTeachers, setLoadingTeachers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CreateGroupResponse | null>(null);

  useEffect(() => {
    let active = true;
    getTeachers()
      .then((items) => {
        if (active) setTeachers(items);
      })
      .catch((requestError: unknown) => {
        if (active) setError(
          requestError instanceof Error
            ? requestError.message
            : "Не удалось загрузить список преподавателей.",
        );
      })
      .finally(() => {
        if (active) setLoadingTeachers(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const options = teachers.map((teacher) => ({
    value: teacher.login ?? teacher.teacherId,
    label: teacher.fullName,
  }));

  const handleTeacherSearchChange = (search: string): void => {
    setTeacherSearch(search);
    setSelectedTeacher("");
  };

  const handleTeacherSelect = (teacherLogin: string): void => {
    const teacher = teachers.find(
      (item) => (item.login ?? item.teacherId) === teacherLogin,
    );
    setSelectedTeacher(teacherLogin);
    setTeacherLogin(teacher?.login ?? "");
    setTeacherSearch(teacher?.fullName ?? "");
  };

  const handleCreateTeacher = async (): Promise<void> => {
    setError("");
    try {
      const teacher = await createTeacher(newTeacherName.trim());
      setTeachers((current) => [...current, teacher]);
      setSelectedTeacher(teacher.login ?? teacher.teacherId);
      setTeacherLogin(teacher.login ?? teacher.teacherId);
      setTeacherSearch(teacher.fullName);
      setTeacherCredentials(teacher);
      setNewTeacherName("");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Не удалось создать преподавателя.",
      );
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      setStudentsText(await file.text());
      setError("");
    } catch {
      setError("Не удалось прочитать файл. Скопируйте список студентов в поле ниже.");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setError("");
    setResult(null);
    const students = studentsText
      .split(/\r?\n/)
      .map((line) => line.split(/[;,]/).map((part) => part.trim()))
      .filter((parts) => parts.length >= 2 && parts[0] && parts[1])
      .filter((parts) => !/^фио$/i.test(parts[0]) && !/^fullname$/i.test(parts[0]))
      .map(([fullName, universityGroup]) => ({ fullName, universityGroup }));

    if (students.length === 0) {
      setError("Добавьте студентов в формате «ФИО, академическая группа».");
      return;
    }

    setSubmitting(true);
    try {
      const created = await createGroup({
        groupName: groupName.trim(),
        teacherLogin: teacherLogin.trim(),
        students,
      });
      setResult(created);
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Не удалось создать группу. Проверьте подключение и повторите попытку.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="create-study-group">
      <form className="create-study-group-form" onSubmit={handleSubmit}>
        <div className="create-study-group-form__field">
          <label htmlFor="group-name">Название группы</label>
          <input
            id="group-name"
            name="groupName"
            type="text"
            value={groupName}
            onChange={(event) => setGroupName(event.target.value)}
            required
          />
        </div>

        <DropdownInput
          placeholder={loadingTeachers ? "Загрузка преподавателей..." : "Выберите преподавателя"}
          options={options}
          value={selectedTeacher}
          searchValue={teacherSearch}
          disabled={loadingTeachers || teachers.length === 0}
          onSearchChange={handleTeacherSearchChange}
          onChange={handleTeacherSelect}
        />
        <div className="create-study-group-form__field">
          <label htmlFor="teacher-login">Логин преподавателя для API</label>
          <input
            id="teacher-login"
            type="text"
            value={teacherLogin}
            onChange={(event) => {
              setTeacherLogin(event.target.value);
              setSelectedTeacher(event.target.value);
            }}
            required
          />
          <p>Если в списке указан только ID, введите логин из учетных данных преподавателя или создайте преподавателя ниже.</p>
        </div>
        <div className="create-study-group-form__field">
          <label htmlFor="new-teacher-name">Создать преподавателя</label>
          <div className="create-study-group-form__teacher">
            <input
              id="new-teacher-name"
              type="text"
              value={newTeacherName}
              onChange={(event) => setNewTeacherName(event.target.value)}
              placeholder="ФИО преподавателя"
            />
            <button type="button" disabled={!newTeacherName.trim()} onClick={() => void handleCreateTeacher()}>
              Создать
            </button>
          </div>
        </div>
        {teacherCredentials?.login && (
          <p role="status">
            Создан преподаватель {teacherCredentials.fullName}: логин <strong>{teacherCredentials.login}</strong>
            {teacherCredentials.password && <> , пароль <strong>{teacherCredentials.password}</strong></>}.
            Сохраните учетные данные.
          </p>
        )}
        {!loadingTeachers && teachers.length === 0 && !error && (
          <p role="status">Преподаватели не найдены.</p>
        )}

        <div className="create-study-group-form__field">
          <label htmlFor="students-file">Загрузить CSV-файл (необязательно)</label>
          <input
            id="students-file"
            name="studentsFile"
            type="file"
            accept=".csv,text/csv,text/plain"
            onChange={(event) => void handleFileChange(event)}
          />
          <label htmlFor="students-data">Список студентов: одна строка на студента</label>
          <textarea
            id="students-data"
            name="students"
            rows={6}
            placeholder={"Иванов Иван Иванович, ИВТ-21\nПетрова Анна Сергеевна, ИВТ-21"}
            value={studentsText}
            onChange={(event) => setStudentsText(event.target.value)}
            required
          />
        </div>

        {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}
        <div className="create-study-group-form__actions">
          <button
            className="create-study-group-form__submit"
            type="submit"
            disabled={submitting || loadingTeachers || !teacherLogin.trim()}
          >
            {submitting ? "Создаём группу..." : "Создать группу"}
          </button>
        </div>
      </form>

      {result && (
        <section className="create-study-group__result" aria-live="polite">
          <h2 className="create-study-group__result-title">Группа «{result.group}» создана</h2>
          {result.created.length > 0 && (
            <>
              <p>Сохраните выданные учетные данные студентов:</p>
              <ul>
                {result.created.map((student) => (
                  <li key={student.login}>
                    {student.fullName} — логин: <strong>{student.login}</strong>, пароль: <strong>{student.password}</strong>
                  </li>
                ))}
              </ul>
            </>
          )}
          {result.failed.length > 0 && (
            <div role="alert">
              <p>Не удалось создать учетные записи:</p>
              <ul>{result.failed.map((student) => <li key={student.fullName}>{student.fullName}: {student.reason}</li>)}</ul>
            </div>
          )}
          <Link to="/app/form/stands">Перейти к развертыванию лаборатории</Link>
        </section>
      )}
    </div>
  );
};
