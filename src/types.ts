export interface LspServerDefinition {
  languageId: string;
  /** Static command — used directly if provided. */
  command?: string;
  args?: string[];
  env?: Record<string, string>;
  /**
   * Optional resolver called per connection.
   * Return null to reject the connection with a descriptive error.
   * Use this when the command must be discovered at runtime
   * (e.g. finding a Python interpreter + pylsp).
   */
  resolve?: () => { command: string; args?: string[] } | null;
}
