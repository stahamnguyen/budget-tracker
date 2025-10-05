/**
 * Discriminated union type for operation results
 */
export type Result<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };
