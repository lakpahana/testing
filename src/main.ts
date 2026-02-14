import { countByRole } from './countByRole';
import { User } from './types';

// Test data with various roles
const testUsers: User[] = [
  { id: 1, name: 'Alice Johnson', role: 'admin' },
  { id: 2, name: 'Bob Smith', role: 'user' },
  { id: 3, name: 'Charlie Brown', role: 'admin' },
  { id: 4, name: 'Diana Prince', role: 'moderator' },
  { id: 5, name: 'Eve Williams' }, // No role assigned
  { id: 6, name: 'Frank Castle', role: 'user' },
  { id: 7, name: 'Grace Hopper', role: 'admin' },
  { id: 8, name: 'Henry Ford',role: undefined }, // No role assigned
  { id: 9, name: 'Iris West', role: 'user' },
  { id: 10, name: 'Jack Ryan', role: 'moderator' },
];

// Execute and log results
console.log('Testing countByRole function...\n');
console.log('Test Users:', testUsers);
console.log('\n--- Results ---');

const result = countByRole(testUsers);
console.log('Role Distribution:', result);

console.log('\n--- Breakdown ---');
for (const [role, count] of Object.entries(result)) {
  console.log(`${role}: ${count} user${count !== 1 ? 's' : ''}`);
}
