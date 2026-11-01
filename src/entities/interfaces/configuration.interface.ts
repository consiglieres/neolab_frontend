export interface IConfiguration {
  id: number | string,
  name: string,
  machines: IMachine[],
}

export interface IMachine {
  id: number | string,
  name: string,
  interfaces: INetworkInterface[],
}

export interface INetworkInterface {
  name: string,
  id: number | string
}