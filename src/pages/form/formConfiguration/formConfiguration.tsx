import {useState, type ReactElement} from "react";
import { Button } from "../../../shared/ui/buttons/button";
import { Dropdown } from "../../../shared/ui/dropdown/dropdown";
import { getConfigurations } from "../../../entities/configurations";
import type { IConfiguration } from "../../../entities/interfaces/configuration.interface";

type IOptions = {
  value: string;
  label: string;
} 

export const FormConfiguration = (): ReactElement => {
  const [configuration, setConfiguration] = useState<string>("");

  const options = (configurations: IConfiguration[]): IOptions[] => {
    const options: IOptions[] = configurations.map((configuration) => ({
          value: configuration.id,
          label: configuration.name
    }));
    return options;
  }

  const handleConfigurationChange = (value: string): void => {
    setConfiguration(value);
  };

  return(
    <section>
      <h2>Добавление конфигурации</h2>
      <form>
        <Dropdown options={options(getConfigurations())} value={configuration} onChange={handleConfigurationChange}/>

        <Button className={"nextForm"} linkURL={"/app/"}>Продолжить</Button>
      </form>
    </section>
  )
}