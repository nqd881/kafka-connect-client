import axios, { AxiosInstance } from "axios";
import { createClientOptions } from "./default";
import {
  ClientOptions,
  Connector,
  ConnectorConfig,
  ConnectorOffset,
  ConnectorStatus,
  Task,
  TaskState,
} from "./types";

export class ConnectorClient {
  private axios: AxiosInstance;
  private clientOptions: ClientOptions;

  constructor(public readonly name: string, clientOptions?: ClientOptions) {
    this.clientOptions = createClientOptions(clientOptions);

    const { protocol, host, port } = this.clientOptions;

    this.axios = axios.create({
      baseURL: `${protocol}://${host}:${port}/connectors/${name}`,
    });
  }

  create = this.updateConfig.bind(this);

  async get() {
    return this.axios.get<Connector>("");
  }

  async updateConfig(config: ConnectorConfig) {
    return this.axios.put<Connector>("config", config);
  }

  async getConfig() {
    return this.axios.get<ConnectorConfig>("config");
  }

  async getStatus() {
    return this.axios.get<ConnectorStatus>("status");
  }

  async restart<IncludeTasks extends boolean>(options?: {
    includeTasks?: IncludeTasks;
    onlyFailed?: boolean;
  }) {
    return this.axios.post<IncludeTasks extends true ? ConnectorStatus : null>(
      "restart",
      {
        params: options,
      }
    );
  }

  async pause() {
    return this.axios.put("pause");
  }

  async resume() {
    return this.axios.put("resume");
  }

  async stop() {
    return this.axios.put("stop");
  }

  async delete() {
    return this.axios.delete("");
  }

  async getTasks() {
    return this.axios.get<Task[]>("tasks");
  }

  async getTaskStatus(taskId: number) {
    return this.axios.get<TaskState>(`tasks/${taskId}/status`);
  }

  async restartTask(taskId: number) {
    return this.axios.post(`tasks/${taskId}/restart`);
  }

  async getTopics() {
    return this.axios.get<string[]>("topics", {
      transformResponse: (data) => {
        return data[this.name].topics;
      },
    });
  }

  async resetTopics() {
    return this.axios.put("topics/reset");
  }

  async getOffsets() {
    return this.axios.get("offsets");
  }

  // Note that the connector must exist and be in the stopped state.
  async alterOffsets(offsets: ConnectorOffset[]) {
    return this.axios.patch("offsets", { offsets });
  }

  async resetOffsets() {
    return this.axios.delete("offsets");
  }
}
