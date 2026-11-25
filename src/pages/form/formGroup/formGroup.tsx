import type { ReactElement } from "react";
import { CreateStudyGroupForm } from "../../../features/create-study-group";
import { PageCard } from "../../../shared/ui/page-card";

export const FormGroup = (): ReactElement => (
  <PageCard
    eyebrow="Новая учебная группа"
    title="Создайте группу"
    description="Укажите преподавателя и добавьте студентов. Для каждой строки укажите ФИО и академическую группу через запятую."
  >
    <CreateStudyGroupForm />
  </PageCard>
);
