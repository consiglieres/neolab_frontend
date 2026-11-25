import type { ReactElement } from "react";
import { CheckStudentLabsForm } from "../../../features/check-student-labs";
import { PageCard } from "../../../shared/ui/page-card";

export const FormStudent = (): ReactElement => (
  <PageCard
    eyebrow="Проверка лабораторных"
    title="Проверить стенды студента"
    description="Введите учетные данные студента, чтобы запустить проверку назначенных лабораторий."
  >
    <CheckStudentLabsForm />
  </PageCard>
);
