export type Pulse = "tap" | "complete" | "confirm" | "success" | "error";
export interface Device {
  pulse(options: { kind: Pulse }): Promise<void>;
  browse(options: { url: string }): Promise<void>;
  backup(options: { json: string; share: boolean }): Promise<{ cancelled?: boolean } | undefined>;
}
export let device: Device | undefined;
export function connectDevice(plugin: Device) {
  device = plugin;
}
