import { expect, test, describe } from "bun:test";
import { parseKeyValuePairs, parseArrays } from './parser.js';

describe('parser', () => {
    const sampleInput = "47|53\n97|13\n75|29\n\n75,47,61,53,29\n97,61,53,29,13";

    test('parseKeyValuePairs should correctly parse pairs', () => {
        const expected = [
            { firstNumber: 47, secondNumber: 53 },
            { firstNumber: 97, secondNumber: 13 },
            { firstNumber: 75, secondNumber: 29 }
        ];

        const result = parseKeyValuePairs(sampleInput);
        expect(result).toEqual(expected);
    });

    test('parseArrays should correctly parse arrays', () => {
        const expected = [
            [75, 47, 61, 53, 29],
            [97, 61, 53, 29, 13]
        ];

        const result = parseArrays(sampleInput);
        expect(result).toEqual(expected);
    });

    test('both parsers should handle empty input', () => {
        const input = "";
        expect(parseKeyValuePairs(input)).toEqual([]);
        expect(parseArrays(input)).toEqual([]);
    });

    test('parsers should convert all numbers to numeric type', () => {
        const input = "47|53\n\n75,47";
        
        const pairs = parseKeyValuePairs(input);
        expect(typeof pairs[0].firstNumber).toBe('number');
        expect(typeof pairs[0].secondNumber).toBe('number');
        
        const arrays = parseArrays(input);
        expect(typeof arrays[0][0]).toBe('number');
    });
});
