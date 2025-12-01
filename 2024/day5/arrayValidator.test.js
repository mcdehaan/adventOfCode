import { expect, test, describe } from "bun:test";
import { validateArrays } from './arrayValidator.js';

describe('arrayValidator', () => {
    test('should return arrays where pairs exist and are in correct order', () => {
        const keyValuePairs = [
            { firstNumber: 1, secondNumber: 3 },
            { firstNumber: 2, secondNumber: 4 }
        ];
        const arrays = [
            [1, 2, 3, 4],  // valid: both pairs exist and are in order
            [4, 3, 2, 1],  // invalid: numbers in wrong order
            [1, 3, 5, 6],  // invalid: missing 2 and 4
            [2, 1, 4, 3]   // invalid: wrong order
        ];

        const result = validateArrays(keyValuePairs, arrays);
        expect(result).toEqual([[1, 2, 3, 4]]);
    });

    test('should handle arrays with no valid pairs', () => {
        const keyValuePairs = [
            { firstNumber: 1, secondNumber: 2 }
        ];
        const arrays = [
            [3, 4, 5],     // invalid: missing both numbers
            [2, 1]         // invalid: wrong order
        ];

        const result = validateArrays(keyValuePairs, arrays);
        expect(result).toEqual([]);
    });

    test('should handle multiple valid arrays', () => {
        const keyValuePairs = [
            { firstNumber: 1, secondNumber: 2 }
        ];
        const arrays = [
            [1, 2, 3],     // valid
            [0, 1, 2],     // valid
            [2, 1]         // invalid: wrong order
        ];

        const result = validateArrays(keyValuePairs, arrays);
        expect(result).toEqual([[1, 2, 3], [0, 1, 2]]);
    });

    test('should handle arrays with repeated numbers', () => {
        const keyValuePairs = [
            { firstNumber: 1, secondNumber: 2 }
        ];
        const arrays = [
            [1, 1, 2],     // valid: first 1 counts
            [1, 2, 1],     // valid: first 1 before 2
            [2, 1, 2]      // invalid: first occurrence of 1 is after 2
        ];

        const result = validateArrays(keyValuePairs, arrays);
        expect(result).toEqual([[1, 1, 2], [1, 2, 1]]);
    });

    test('should validate all pairs in each array', () => {
        const keyValuePairs = [
            { firstNumber: 1, secondNumber: 2 },
            { firstNumber: 3, secondNumber: 4 }
        ];
        const arrays = [
            [1, 2, 3, 4],      // valid: both pairs in order
            [1, 2, 4, 3],      // invalid: second pair in wrong order
            [3, 4, 1, 2]       // valid: both pairs in order
        ];

        const result = validateArrays(keyValuePairs, arrays);
        expect(result).toEqual([[1, 2, 3, 4], [3, 4, 1, 2]]);
    });
});
