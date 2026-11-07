import { useState, type ReactElement } from "react";
import type { IUser } from "../../entities/interfaces/user.interface";
import "./list.css";

type ListProps = {
  users: IUser[],
  view: string | "students" | "groups"
};

export const List = ({ users, view }: ListProps): ReactElement => {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(() => new Set());

  if (view === "groups") {
    const groups = [...new Set(
      users
        .filter((user) => user.role === "student" && user.universityGroup)
        .map((user) => user.universityGroup),
    )];

    const toggleGroup = (group: string): void => {
      setExpandedGroups((currentGroups) => {
        const nextGroups = new Set(currentGroups);
        if (nextGroups.has(group)) {
          nextGroups.delete(group);
        } else {
          nextGroups.add(group);
        }
        return nextGroups;
      });
    };

    return (
      <section className="list list--groups">
        {groups.map((group) => (
          <article className="list__group" key={group}>
            <button
              className="list__group-toggle"
              type="button"
              aria-expanded={expandedGroups.has(group)}
              aria-controls={`group-students-${encodeURIComponent(group)}`}
              onClick={() => toggleGroup(group)}
            >
              <span className="list__group-title">
                <span className="list__label">Учебная группа</span>
                <span className="list__group-name">{group}</span>
              </span>
              <span className="list__group-meta">
                {users.filter((user) => user.role === "student" && user.universityGroup === group).length} студентов
                <span className="list__group-chevron" aria-hidden="true">
                  {expandedGroups.has(group) ? "−" : "+"}
                </span>
              </span>
            </button>
            {expandedGroups.has(group) && (
              <ul
                className="list__group-students"
                id={`group-students-${encodeURIComponent(group)}`}
              >
                {users
                  .filter((user) => user.role === "student" && user.universityGroup === group)
                  .map((user) => (
                    <li key={user.id}>{user.fullName}</li>
                  ))}
              </ul>
            )}
          </article>
        ))}
      </section>
    );
  }

  if (view === "students") {
    return (
      <section className="list">
        {users.map((user) => (
          <article className="list__student" key={user.id}>
            <div className="list__student-info">
              <h2>{user.fullName}</h2>
              <p>{user.universityGroup}</p>
            </div>
            {user.role === "admin" && <span className="list__role">Администратор</span>}
          </article>
        ))}
      </section>
    );
  }

  return (
    <p className="list__empty">Студенты не найдены</p>
  );
}