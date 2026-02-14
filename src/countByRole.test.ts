import { countByRole } from './countByRole';
import { User } from './types';

describe('countByRole', () => {
  describe('Core Behavior', () => {
    it('should correctly count users by their assigned roles', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob', role: 'user' },
        { id: 3, name: 'Charlie', role: 'admin' },
        { id: 4, name: 'Diana', role: 'moderator' },
        { id: 5, name: 'Eve', role: 'user' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({
        admin: 2,
        user: 2,
        moderator: 1,
      });
    });

    it('should return a Record<string, number>', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'admin' },
      ];

      const result = countByRole(users);

      expect(typeof result).toBe('object');
      expect(result).not.toBeNull();
      Object.values(result).forEach((count) => {
        expect(typeof count).toBe('number');
      });
    });

    it('should handle a single user correctly', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'admin' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({ admin: 1 });
    });

    it('should count multiple users with the same role', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob', role: 'admin' },
        { id: 3, name: 'Charlie', role: 'admin' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({ admin: 3 });
    });
  });

  describe('Edge Cases', () => {
    it('should return an empty object for an empty input array', () => {
      const users: User[] = [];

      const result = countByRole(users);

      expect(result).toEqual({});
    });

    it('should categorize users without a role as "unknown"', () => {
      const users: User[] = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({ unknown: 2 });
    });

    it('should handle users with undefined role', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: undefined },
        { id: 2, name: 'Bob', role: 'admin' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({
        unknown: 1,
        admin: 1,
      });
    });

    it('should handle mixed valid and missing roles', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie', role: 'user' },
        { id: 4, name: 'Diana' },
        { id: 5, name: 'Eve', role: 'admin' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({
        admin: 2,
        user: 1,
        unknown: 2,
      });
    });

    it('should handle all users having no role', () => {
      const users: User[] = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({ unknown: 3 });
    });

    it('should handle users with various unique roles', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob', role: 'moderator' },
        { id: 3, name: 'Charlie', role: 'guest' },
        { id: 4, name: 'Diana', role: 'viewer' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({
        admin: 1,
        moderator: 1,
        guest: 1,
        viewer: 1,
      });
    });
  });

  describe('Data Integrity', () => {
    it('should not mutate the input array', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob', role: 'user' },
        { id: 3, name: 'Charlie' },
      ];

      const originalUsers = JSON.parse(JSON.stringify(users));

      countByRole(users);

      expect(users).toEqual(originalUsers);
    });

    it('should not mutate individual user objects', () => {
      const user1 = { id: 1, name: 'Alice', role: 'admin' };
      const user2 = { id: 2, name: 'Bob' };
      const users: User[] = [user1, user2];

      const user1Copy = { ...user1 };
      const user2Copy = { ...user2 };

      countByRole(users);

      expect(user1).toEqual(user1Copy);
      expect(user2).toEqual(user2Copy);
    });

    it('should produce the same result when called multiple times with the same input', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob', role: 'user' },
        { id: 3, name: 'Charlie', role: 'admin' },
      ];

      const result1 = countByRole(users);
      const result2 = countByRole(users);
      const result3 = countByRole(users);

      expect(result1).toEqual(result2);
      expect(result2).toEqual(result3);
    });
  });

  describe('Real-World Scenarios', () => {
    it('should handle a large dataset efficiently', () => {
      const users: User[] = Array.from({ length: 1000 }, (_, index) => ({
        id: index + 1,
        name: `User ${index + 1}`,
        role: index % 3 === 0 ? 'admin' : index % 3 === 1 ? 'user' : undefined,
      }));

      const result = countByRole(users);

      expect(result).toEqual({
        admin: 334,
        user: 333,
        unknown: 333,
      });
    });

    it('should handle role names with special characters and spaces', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: 'super-admin' },
        { id: 2, name: 'Bob', role: 'power user' },
        { id: 3, name: 'Charlie', role: 'super-admin' },
        { id: 4, name: 'Diana', role: 'content_editor' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({
        'super-admin': 2,
        'power user': 1,
        'content_editor': 1,
      });
    });

    it('should treat empty string as "unknown"', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: '' },
        { id: 2, name: 'Bob', role: 'admin' },
        { id: 3, name: 'Charlie', role: '' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({
        unknown: 2,
        admin: 1,
      });
    });

    it('should treat all falsy values as "unknown"', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: '' },
        { id: 2, name: 'Bob', role: undefined },
        { id: 3, name: 'Charlie' },
        { id: 4, name: 'Diana', role: 'admin' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({
        unknown: 3,
        admin: 1,
      });
    });

    it('should handle whitespace-only strings as valid roles', () => {
      const users: User[] = [
        { id: 1, name: 'Alice', role: '   ' },
        { id: 2, name: 'Bob', role: 'admin' },
        { id: 3, name: 'Charlie', role: '   ' },
      ];

      const result = countByRole(users);

      expect(result).toEqual({
        '   ': 2,
        admin: 1,
      });
    });
  });

  describe('Legacy JavaScript Compatibility', () => {
    describe('Null Role Handling', () => {
      it('should treat null role as "unknown"', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: null as any },
          { id: 2, name: 'Bob', role: 'admin' },
          { id: 3, name: 'Charlie', role: null as any },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          unknown: 2,
          admin: 1,
        });
      });

      it('should handle mixed null, undefined, and empty values', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: null as any },
          { id: 2, name: 'Bob', role: undefined },
          { id: 3, name: 'Charlie', role: '' },
          { id: 4, name: 'Diana', role: 'admin' },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          unknown: 3,
          admin: 1,
        });
      });
    });

    describe('Non-String Role Values', () => {
      it('should treat numeric 0 as "unknown"', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: 0 as any },
          { id: 2, name: 'Bob', role: 'admin' },
          { id: 3, name: 'Charlie', role: 0 as any },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          unknown: 2,
          admin: 1,
        });
      });

      it('should treat truthy number as string key', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: 123 as any },
          { id: 2, name: 'Bob', role: 456 as any },
          { id: 3, name: 'Charlie', role: 123 as any },
          { id: 4, name: 'Diana', role: 'admin' },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          '123': 2,
          '456': 1,
          admin: 1,
        });
      });

      it('should treat false as "unknown"', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: false as any },
          { id: 2, name: 'Bob', role: 'admin' },
          { id: 3, name: 'Charlie', role: false as any },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          unknown: 2,
          admin: 1,
        });
      });

      it('should treat true as string key "true"', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: true as any },
          { id: 2, name: 'Bob', role: 'admin' },
          { id: 3, name: 'Charlie', role: true as any },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          true: 2,
          admin: 1,
        });
      });

      it('should handle all falsy values consistently', () => {
        const users: User[] = [
          { id: 1, name: 'User1', role: 0 as any },
          { id: 2, name: 'User2', role: false as any },
          { id: 3, name: 'User3', role: null as any },
          { id: 4, name: 'User4', role: undefined },
          { id: 5, name: 'User5', role: '' },
          { id: 6, name: 'User6', role: 'admin' },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          unknown: 5,
          admin: 1,
        });
      });

      it('should handle all truthy non-string values as string keys', () => {
        const users: User[] = [
          { id: 1, name: 'User1', role: 1 as any },
          { id: 2, name: 'User2', role: true as any },
          { id: 3, name: 'User3', role: 42 as any },
          { id: 4, name: 'User4', role: 1 as any },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          '1': 2,
          true: 1,
          '42': 1,
        });
      });
    });

    describe('Explicit "unknown" Role Collision', () => {
      it('should merge explicit "unknown" with fallback unknowns', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: 'unknown' },
          { id: 2, name: 'Bob' },
          { id: 3, name: 'Charlie', role: undefined },
          { id: 4, name: 'Diana', role: 'admin' },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          unknown: 3,
          admin: 1,
        });
      });

      it('should count all variations of unknown consistently', () => {
        const users: User[] = [
          { id: 1, name: 'User1', role: 'unknown' },
          { id: 2, name: 'User2', role: '' },
          { id: 3, name: 'User3', role: null as any },
          { id: 4, name: 'User4' },
          { id: 5, name: 'User5', role: 0 as any },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          unknown: 5,
        });
      });
    });

    describe('Prototype Pollution Edge Case', () => {
      it('should handle "__proto__" as a normal role key', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: '__proto__' },
          { id: 2, name: 'Bob', role: 'admin' },
          { id: 3, name: 'Charlie', role: '__proto__' },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          ['__proto__']: 2,
          admin: 1,
        });
      });

      it('should handle "constructor" as a normal role key', () => {
        const users: User[] = [
          { id: 1, name: 'Alice', role: 'constructor' },
          { id: 2, name: 'Bob', role: 'admin' },
          { id: 3, name: 'Charlie', role: 'constructor' },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          constructor: 2,
          admin: 1,
        });
      });

      it('should handle "toString" and other prototype method names', () => {
        const users: User[] = [
          { id: 1, name: 'User1', role: 'toString' },
          { id: 2, name: 'User2', role: 'valueOf' },
          { id: 3, name: 'User3', role: 'hasOwnProperty' },
          { id: 4, name: 'User4', role: 'toString' },
        ];

        const result = countByRole(users);

        expect(result).toEqual({
          toString: 2,
          valueOf: 1,
          hasOwnProperty: 1,
        });
      });
    });
  });
});
