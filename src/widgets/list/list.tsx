import type { ReactElement } from "react";
import type { IUser } from "../../entities/interfaces/user.interface";

type ListProps = {
  users: IUser[],
  view: string | "students" | "groups"
};

export const List = ({ users, view }: ListProps): ReactElement => {
  if (view === "groups") {
    const groups = [...new Set(users.map((user) => user.universityGroup))];

    return (
      <section className="list">
        {groups.map((group) => (
          <p key={group}>{group}</p>
        ))}
      </section>
    );
  }

  if (view === "students") {
    return (
      <section className="list">
        {users.map((user) => (
          <div key={user.id}>
            <p>{user.fullName}</p>
            <p>{user.universityGroup}</p>
          </div>
        ))}
      </section>
    );
  }

  return (
    <p>Студенты не найдены</p>
  );
}