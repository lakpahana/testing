// legacy.js
/**
 * Given an array of user objects, returns a map from role to count.
 * A user object looks like { id: number, name: string, role?: string }.
 */
function countByRole(users) {
  const result = {};
  for (let i = 0; i < users.length; i++) {
    const role = users[i].role || 'unknown';
    if (result[role]) {
      result[role]++;
    } else {
      result[role] = 1;
    }
  }
  return result;
}
module.exports = { countByRole };
