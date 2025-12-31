import {
  WorkflowEntrypoint,
  WorkflowStep,
  DurableObject,
} from "cloudflare:workers";

interface Env {
  REMOTE_STATE: DurableObjectNamespace<State>;
}

export class State extends DurableObject {
  async getState() {
    return Promise.resolve({ state: "foobar" });
  }
}

export class MyWorkflow extends WorkflowEntrypoint<Env> {
  override async run(_: unknown, step: WorkflowStep) {
    const stub = this.env.REMOTE_STATE.getByName("remote-state");

    // Error: I was expecting a type matching `Promise<Serializable<{ state: string; } & Disposable>>`, but instead you passed `Promise<{ state: string; } & Disposable>`.
    const result = await step.do("get remote state", async () => stub.getState());

    return result;
  }
}
