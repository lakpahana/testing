import { User } from './types';

/**
 * Counts the number of users grouped by their role.
 *
 * Users without a role are counted under the 'unknown' category.
 * This function provides a convenient way to analyze the distribution
 * of users across different roles in the system.
 *
 * @param users - An array of user objects to be counted
 * @returns A record mapping each role to the number of users with that role
 *
 * @example
 * ```ts
 * const users = [
 *   { id: 1, name: 'Alice', role: 'admin' },
 *   { id: 2, name: 'Bob', role: 'user' },
 *   { id: 3, name: 'Charlie' },
 *   { id: 4, name: 'Diana', role: 'admin' }
 * ];
 *
 * const counts = countByRole(users);
 * // Returns: { admin: 2, user: 1, unknown: 1 }
 * ```
 */
export const countByRole = (users: User[]): Record<string, number> => {
  return users.reduce<Record<string, number>>((accumulator, user) => {
    const role = user.role || 'unknown';
    accumulator[role] = (accumulator[role] ?? 0) + 1;
    return accumulator;
  }, Object.create(null));
};
