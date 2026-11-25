import { useState, type ReactElement } from "react";
import { CheckLabConfigurationForm } from "../../../features/check-lab-configuration";
import { DeployLabForm } from "../../../features/deploy-lab";
import { PageCard } from "../../../shared/ui/page-card";

export const FormStands = (): ReactElement => {
  const [labName, setLabName] = useState("");

  return (
    <PageCard
      eyebrow="Управление лабораториями"
      title="Развертывание и проверка"
      description="Выберите лабораторию и учебную группу для развертывания или проверьте конфигурацию лаборатории."
    >
      <DeployLabForm labName={labName} onLabChange={setLabName} />
      <CheckLabConfigurationForm labName={labName} />
    </PageCard>
  );
};
