import { Link } from "react-router";
import type { StudentLabRecord } from "../../../entities/student";
import "./student-labs-list.css";

interface StudentLabsListProps {
  records: StudentLabRecord[];
  view: "students" | "groups";
}

export function StudentLabsList({ records, view }: StudentLabsListProps) {
  if (records.length === 0) {
    return <p className="student-labs-list__empty">Записи не найдены</p>;
  }

  if (view === "groups") {
    const groups = new Map<string, StudentLabRecord[]>();
    for (const record of records) {
      groups.set(record.group, [...(groups.get(record.group) ?? []), record]);
    }

    return (
      <section className="student-labs-list student-labs-list--groups">
        {[...groups.entries()].map(([groupName, students]) => (
          <article className="student-labs-list__group" key={groupName}>
            <h2 className="student-labs-list__group-title">{groupName}</h2>
            <ul className="student-labs-list__records">
              {students.map((record) => (
                <li
                  className="student-labs-list__record"
                  key={`${record.student.studentId}-${record.name}`}
                >
                  <Link to={`/app/students/${encodeURIComponent(record.student.studentId)}`}>
                    {record.student.fullName}
                  </Link>
                  <span>{record.name} · {record.status} · {record.score} баллов</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section className="student-labs-list">
      {records.map((record) => (
        <article
          className="student-labs-list__student"
          key={`${record.student.studentId}-${record.name}`}
        >
          <div className="student-labs-list__student-info">
            <h2>
              <Link to={`/app/students/${encodeURIComponent(record.student.studentId)}`}>
                {record.student.fullName}
              </Link>
            </h2>
            <p>{record.student.universityGroup} · группа {record.group}</p>
            <p className="student-labs-list__meta">
              {record.name} · {record.status} · {record.score} баллов
              {record.checkedAt ? ` · проверено ${new Date(record.checkedAt).toLocaleString()}` : ""}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
