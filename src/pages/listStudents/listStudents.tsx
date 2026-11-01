import { useState, type ReactElement } from "react";
import { Input } from "../../shared/ui/inputs/input";
import { Dropdown } from "../../shared/ui/dropdown/dropdown";
import { List } from "../../widgets/list/list";
import { mockStudents } from "../../mocks/mock-data";
import type { IUser } from "../../entities/interfaces/user.interface";

export const ListStudents = (): ReactElement => {
  const students: IUser[] = mockStudents;
  const [view, setView] = useState("students");

  return (
    <section className="list-students">
      <header>
        <h1>Список студентов</h1>
        <div className="finder">
          <section className="finder__student">
            <Input placeholder="Поиск студента..." type="text"  
            autoComplete="off" className="finder__input" 
            name="studentSearch" />
            <Dropdown options={[
              { value: "students", label: "Студенты" },
              { value: "groups", label: "Группы" },
            ]}
            value={view} 
            onChange={setView} />
          </section>
        </div>

      </header>
      <List users={students} view={view} />
    </section>
  )
}