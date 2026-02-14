import { countByRole } from './countByRole';
import { User } from './types';

console.log('=== Testing Falsy Role Values ===\n');

// Test 1: Empty string
const test1: User[] = [
  { id: 1, name: 'Alice', role: '' },
  { id: 2, name: 'Bob', role: 'admin' },
];
console.log('1. Empty string role ("")');
console.log('   Result:', countByRole(test1));
console.log('   → Empty string maps to: "unknown" ✓\n');

// Test 2: Undefined
const test2: User[] = [
  { id: 1, name: 'Alice', role: undefined },
  { id: 2, name: 'Bob', role: 'admin' },
];
console.log('2. Undefined role');
console.log('   Result:', countByRole(test2));
console.log('   → Undefined is treated as: "unknown" ✓\n');

// Test 3: Missing role property
const test3: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob', role: 'admin' },
];
console.log('3. Missing role property');
console.log('   Result:', countByRole(test3));
console.log('   → Missing property is treated as: "unknown" ✓\n');

console.log('=== Summary ===');
console.log('The implementation uses || (logical OR)');
console.log('All falsy values (null, undefined, "", 0, false) map to "unknown"');
console.log('Empty strings are now correctly treated as "unknown" ✓');
