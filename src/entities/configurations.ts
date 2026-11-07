import { mockGoldenStands } from "../mocks/configurations";
import type { IConfiguration } from "./interfaces/configuration.interface";

export const getConfigurations = (): IConfiguration[] => {
  return mockGoldenStands;
}