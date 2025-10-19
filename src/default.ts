import { ClientOptions } from "./types";

export const DEFAULT_CLIENT_OPTIONS: ClientOptions = {
  protocol: "http",
  host: "localhost",
  port: 8083,
};

export const createClientOptions = (clientOptions?: ClientOptions) => {
  return Object.assign({}, DEFAULT_CLIENT_OPTIONS, clientOptions);
};
