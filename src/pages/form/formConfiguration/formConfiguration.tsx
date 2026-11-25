import type { ReactElement } from "react";
import { CreateLabForm } from "../../../features/create-lab";
import { PageCard } from "../../../shared/ui/page-card";

export const FormConfiguration = (): ReactElement => (
  <PageCard
    eyebrow="Настройка лаборатории"
    title="Создание лаборатории"
    description="Выберите пул и шаблоны виртуальных машин, из которых будет собран стенд."
  >
    <CreateLabForm />
  </PageCard>
);
