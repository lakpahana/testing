/**
 * Represents a user entity in the system.
 */
export interface User {
  id: number;
  name: string;
  role?: string | null; // Role can be optional or null
}
