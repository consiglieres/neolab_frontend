import type { IConfiguration } from "../entities/interfaces/configuration.interface";

export const mockGoldenStands: IConfiguration[] = [
  {
    id: 1,
    name: "Frontend: React + TypeScript",
    machines: [
      {
        id: 101,
        name: "frontend-dev-01",
        interfaces: [
          { id: "101-ens18", name: "ens18" },
          { id: "101-ens19", name: "ens19" },
        ],
      },
      {
        id: 102,
        name: "frontend-test-01",
        interfaces: [
          { id: "102-ens18", name: "ens18" },
          { id: "102-ens19", name: "ens19" },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Backend: Node.js + PostgreSQL",
    machines: [
      {
        id: 201,
        name: "backend-api-01",
        interfaces: [
          { id: "201-ens18", name: "ens18" },
          { id: "201-ens19", name: "ens19" },
        ],
      },
      {
        id: 202,
        name: "backend-db-01",
        interfaces: [
          { id: "202-ens18", name: "ens18" },
          { id: "202-ens20", name: "ens20" },
        ],
      },
    ],
  },
  {
    id: 3,
    name: "DevOps: Docker + CI/CD",
    machines: [
      {
        id: 301,
        name: "devops-runner-01",
        interfaces: [
          { id: "301-ens18", name: "ens18" },
          { id: "301-ens19", name: "ens19" },
        ],
      },
      {
        id: 302,
        name: "devops-registry-01",
        interfaces: [
          { id: "302-ens18", name: "ens18" },
          { id: "302-ens19", name: "ens19" },
        ],
      },
    ],
  },
];
