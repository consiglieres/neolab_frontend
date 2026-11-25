import { useEffect, useState, type ReactElement } from "react";
import { Link, useParams } from "react-router";
import { getStudentLabs, type StudentLabRecord } from "../../entities/student";
import { FeedbackMessage } from "../../shared/ui/feedback-message";
import "./studentDetails.css";

export const StudentDetails = (): ReactElement => {
  const { studentId } = useParams();
  const [records, setRecords] = useState<StudentLabRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    if (!studentId) return;
    getStudentLabs({ student: studentId })
      .then((items) => {
        if (active) setRecords(items.filter((item) => item.student.studentId === studentId));
      })
      .catch((requestError: unknown) => {
        if (active) setError(
          requestError instanceof Error ? requestError.message : "Не удалось загрузить данные студента.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [studentId]);

  const student = records[0]?.student;

  if (studentId && loading) {
    return <FeedbackMessage variant="info">Загружаем профиль...</FeedbackMessage>;
  }
  if (!student) {
    return (
      <section className="student-details">
        <p className="student-details__eyebrow">Профиль студента</p>
        <h1>{error ? "Не удалось загрузить профиль" : "Студент не найден"}</h1>
        {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}
        <Link className="student-details__back" to="/app">Вернуться к списку</Link>
      </section>
    );
  }

  return (
    <section className="student-details">
      <header className="student-details__heading">
        <p className="student-details__eyebrow">Профиль студента</p>
        <h1>{student.fullName}</h1>
      </header>

      <dl className="student-details__facts">
        <div><dt>ID студента</dt><dd>{student.studentId}</dd></div>
        <div><dt>Учебная группа</dt><dd>{student.universityGroup || "Не указана"}</dd></div>
        <div><dt>Группа стендов</dt><dd>{records[0].group}</dd></div>
      </dl>

      <section className="student-details__stands">
        <h2>Лабораторные стенды</h2>
        {records.length ? (
          <ul>
            {records.map((record) => (
              <li key={`${record.name}-${record.checkedAt}`}>
                {record.name}: {record.status}, {record.score} баллов
                {record.checkedAt ? ` (проверено ${new Date(record.checkedAt).toLocaleString()})` : ""}
              </li>
            ))}
          </ul>
        ) : <p>Студенту пока не назначены лаборатории.</p>}
      </section>

      <Link className="student-details__back" to="/app">Вернуться к списку</Link>
    </section>
  );
};
