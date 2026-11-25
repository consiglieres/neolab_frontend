import type { LabConfigCheckRequest } from "../../../entities/lab";

export function isLabConfigCheckRequest(
  value: unknown,
): value is LabConfigCheckRequest {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value).every(
    (checks) =>
      Array.isArray(checks) &&
      checks.every(
        (check) =>
          typeof check === "object" &&
          check !== null &&
          "name" in check &&
          typeof check.name === "string" &&
          "description" in check &&
          typeof check.description === "string" &&
          "output" in check &&
          "goss" in check,
      ),
  );
}
