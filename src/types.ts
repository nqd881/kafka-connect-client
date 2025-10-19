import { ConnectorStateValue, TaskStateValue } from "./const";

export type ConnectWorkerInfo = {
  version: string;
  commit: string;
  kafka_cluster_id: string;
};

export type ClientOptions = {
  protocol?: string;
  host?: string;
  port?: string | number;
};

export type ConnectorConfig = Record<string, string>;

export type ConnectorType = "sink" | "source";

export type ConnectorOffset = {
  partition: Record<string, unknown>;
  offset: Record<string, unknown> | null;
};

export type ConnectorExpandOption = "status" | "info";

export type Connector = {
  name: string;
  config: ConnectorConfig;
  tasks: TaskId[];
  type?: ConnectorType;
};

export type ConnectorState = {
  state: ConnectorStateValue;
  worker_id: string;
};

export type ConnectorStatus = {
  name: string;
  connector: ConnectorState;
  tasks: TaskState[];
  type?: ConnectorType;
};

export type TaskId = {
  connector: string;
  id: number;
};

export type TaskConfig = Record<string, string>;

export type Task = {
  id: TaskId;
  config: TaskConfig;
};

export type TaskState = {
  id: string;
  state: TaskStateValue;
  worker_id: string;
  trace?: string;
};

/* ---------------------------------------------------------------- */

export type ConnectorPlugin = {
  class: string;
  type: string;
  version: string;
};

/* ---------------------------------------------------------------- */
export type ExpandedConnector<T extends ConnectorExpandOption> = Pick<
  {
    info: Connector;
    status: ConnectorStatus;
  },
  T
>;
