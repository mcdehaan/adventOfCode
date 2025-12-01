import { findMASPatterns } from './masPattern.js';

describe('findMASPatterns', () => {
    test('should return empty array for empty input', () => {
        expect(findMASPatterns([])).toEqual([]);
        expect(findMASPatterns(null)).toEqual([]);
    });

    test('should find diagonal down-right MAS pattern', () => {
        const grid = [
            ['M', '.', '.'],
            ['.', 'A', '.'],
            ['.', '.', 'S']
        ];
        const expected = [{
            start: { row: 0, col: 0 },
            direction: 'down-right',
            pattern: [
                { row: 0, col: 0 },
                { row: 1, col: 1 },
                { row: 2, col: 2 }
            ]
        }];
        expect(findMASPatterns(grid)).toEqual(expected);
    });

    test('should find diagonal up-right MAS pattern', () => {
        const grid = [
            ['.', '.', 'S'],
            ['.', 'A', '.'],
            ['M', '.', '.']
        ];
        const expected = [{
            start: { row: 2, col: 0 },
            direction: 'up-right',
            pattern: [
                { row: 2, col: 0 },
                { row: 1, col: 1 },
                { row: 0, col: 2 }
            ]
        }];
        expect(findMASPatterns(grid)).toEqual(expected);
    });

    test('should find overlapping diagonal MAS patterns', () => {
        const grid = [
            ['M', '.', 'S'],
            ['.', 'A', '.'],
            ['M', '.', 'S']
        ];
        const expected = [
            {
                start: { row: 0, col: 0 },
                direction: 'down-right',
                pattern: [
                    { row: 0, col: 0 },
                    { row: 1, col: 1 },
                    { row: 2, col: 2 }
                ]
            },
            {
                start: { row: 2, col: 0 },
                direction: 'up-right',
                pattern: [
                    { row: 2, col: 0 },
                    { row: 1, col: 1 },
                    { row: 0, col: 2 }
                ]
            }
        ];
        expect(findMASPatterns(grid)).toEqual(expected);
    });

    test('should handle line endings', () => {
        const grid = [
            ['M\\r', '.\\r', '.\\r'],
            ['.\\r', 'A\\r', '.\\r'],
            ['.\\r', '.\\r', 'S\\r']
        ];
        const expected = [{
            start: { row: 0, col: 0 },
            direction: 'down-right',
            pattern: [
                { row: 0, col: 0 },
                { row: 1, col: 1 },
                { row: 2, col: 2 }
            ]
        }];
        expect(findMASPatterns(grid)).toEqual(expected);
    });

    test('should not find non-diagonal MAS patterns', () => {
        const grid = [
            ['M', 'A', 'S'],  // horizontal
            ['M', '.', '.'],
            ['A', '.', '.'],  // vertical
            ['S', '.', '.']
        ];
        expect(findMASPatterns(grid)).toEqual([]);
    });
});
