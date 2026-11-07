import { useState, type ReactElement } from "react";
import { Input } from "../../shared/ui/inputs/input";
import { Dropdown } from "../../shared/ui/dropdown/dropdown";
import { List } from "../../widgets/list/list";
import { mockStudents } from "../../mocks/mock-data";
import type { IUser } from "../../entities/interfaces/user.interface";
import "./listStudents.css";

export const ListStudents = (): ReactElement => {
  const students: IUser[] = mockStudents;
  const [view, setView] = useState("students");

  return (
    <section className="list-students">
      <div className="list-students__heading">
        <div>
          <p className="list-students__eyebrow">Управление обучением</p>
          <h1>Студенты и группы</h1>
          <p className="list-students__description">Список участников и их учебных групп</p>
        </div>
        <div className="finder">
          <div className="finder__student">
            <Input placeholder="Поиск студента..." type="text"  
            autoComplete="off" className="finder__input" 
            name="studentSearch" />
            <Dropdown options={[
              { value: "students", label: "Студенты" },
              { value: "groups", label: "Группы" },
            ]}
            value={view} 
            onChange={setView} />
          </div>
        </div>

      </div>
      <List users={students} view={view} />
    </section>
  )
}