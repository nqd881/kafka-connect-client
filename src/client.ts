import axios, { AxiosInstance, AxiosResponse } from "axios";
import { ConnectorClient } from "./connector-client";
import { createClientOptions } from "./default";
import {
  ClientOptions,
  Connector,
  ConnectorConfig,
  ConnectorExpandOption,
  ConnectorPlugin,
  ConnectWorkerInfo,
  ExpandedConnector,
} from "./types";

export class KafkaConnectClient {
  private axios: AxiosInstance;
  private clientOptions: ClientOptions;

  constructor(clientOptions?: ClientOptions) {
    this.clientOptions = createClientOptions(clientOptions);

    const { protocol, host, port } = this.clientOptions;

    this.axios = axios.create({
      baseURL: `${protocol}://${host}:${port}`,
    });
  }

  async getCluster() {
    return this.axios.get<ConnectWorkerInfo>("/");
  }

  async getConnectors(): Promise<AxiosResponse<string[]>>;
  async getConnectors<T extends ConnectorExpandOption>(options: {
    expand: T[];
  }): Promise<AxiosResponse<ExpandedConnector<T>[]>>;
  async getConnectors<T extends ConnectorExpandOption>(options?: {
    expand: T[];
  }) {
    // At runtime, you check if options is truly undefined
    if (typeof options === "undefined") {
      return this.axios.get<string[]>("connectors");
    } else {
      return this.axios.get<ExpandedConnector<T>[]>("connectors", {
        params: options,
      });
    }
  }
  async createConnector(name: string, config: ConnectorConfig) {
    return this.axios.post<Connector>("connectors", { name, config });
  }

  connector(name: string) {
    return new ConnectorClient(name, this.clientOptions);
  }

  async getConnectorPlugins(options?: { connectorsOnly: boolean }) {
    return this.axios.get<ConnectorPlugin[]>("connector-plugins", {
      params: options,
    });
  }

  async validateConnectorConfig(pluginName: string, config: ConnectorConfig) {
    return this.axios.put<{
      name: string;
      error_count: number;
      groups: string[];
      config: {
        definition: Record<string, any>;
        value: Record<string, any>;
      }[];
    }>(`connector-plugins/${pluginName}/config/validate`, config);
  }
}
