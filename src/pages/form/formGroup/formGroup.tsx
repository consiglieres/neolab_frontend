import "./formGroup.css";
import { useState, type ChangeEvent, type ReactElement } from "react";
import { DropdownInput } from "../../../shared/ui/dropdown/dropdowninput";
import { mockTeachers } from "../../../mocks/mock-data";
import { Button } from "../../../shared/ui/buttons/button";

export const FormGroup = (): ReactElement => {
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [teacherSearch, setTeacherSearch] = useState("");
  const [studentsFile, setStudentsFile] = useState<File | null>(null);

  const options = mockTeachers.map((teacher) => ({
    value: teacher.id,
    label: teacher.name,
  }));

  const handleTeacherSearchChange = (search: string): void => {
    setTeacherSearch(search);
    setSelectedTeacher("");
  };

  const handleTeacherSelect = (teacherId: string): void => {
    const teacher = mockTeachers.find((item) => item.id === teacherId);
    setSelectedTeacher(teacherId);
    setTeacherSearch(teacher?.name ?? "");
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setStudentsFile(event.target.files?.[0] ?? null);
  };

  return (
    <section className="form-group">
      <header className="form-group__heading">
        <p className="form-group__eyebrow">Новая группа стендов</p>
        <h1>Создайте группу</h1>
        <p className="form-group__description">
          Загрузите список студентов и назначьте преподавателя группы.
        </p>
      </header>

      <form>
        <div className="form-group__field">
          <label htmlFor="students-file">Файл со списком студентов</label>
          <input
            id="students-file"
            name="studentsFile"
            type="file"
            onChange={handleFileChange}
          />
          {studentsFile && <p className="form-group__file-name">Выбран файл: {studentsFile.name}</p>}
        </div>

        <DropdownInput
          placeholder="Выберите преподавателя"
          options={options}
          value={selectedTeacher}
          searchValue={teacherSearch}
          onSearchChange={handleTeacherSearchChange}
          onChange={handleTeacherSelect}
        />
        <div className="form-group__actions">
          <Button className="nextForm" linkURL="/app/">Продолжить</Button>
        </div>
      </form>
    </section>
  );
};