import { findXMASPatterns } from './xmasPattern.js';

describe('findXMASPatterns', () => {
    test('should return empty array for empty input', () => {
        expect(findXMASPatterns([])).toEqual([]);
        expect(findXMASPatterns(null)).toEqual([]);
    });

    test('should find horizontal XMAS pattern', () => {
        const grid = [['X', 'M', 'A', 'S']];
        const expected = [{
            start: { row: 0, col: 0 },
            direction: 'right',
            pattern: [
                { row: 0, col: 0 },
                { row: 0, col: 1 },
                { row: 0, col: 2 },
                { row: 0, col: 3 }
            ]
        }];
        expect(findXMASPatterns(grid)).toEqual(expected);
    });

    test('should find vertical XMAS pattern', () => {
        const grid = [
            ['X'],
            ['M'],
            ['A'],
            ['S']
        ];
        const expected = [{
            start: { row: 0, col: 0 },
            direction: 'down',
            pattern: [
                { row: 0, col: 0 },
                { row: 1, col: 0 },
                { row: 2, col: 0 },
                { row: 3, col: 0 }
            ]
        }];
        expect(findXMASPatterns(grid)).toEqual(expected);
    });

    test('should find diagonal XMAS pattern', () => {
        const grid = [
            ['X', '.', '.', '.'],
            ['.', 'M', '.', '.'],
            ['.', '.', 'A', '.'],
            ['.', '.', '.', 'S']
        ];
        const expected = [{
            start: { row: 0, col: 0 },
            direction: 'down-right',
            pattern: [
                { row: 0, col: 0 },
                { row: 1, col: 1 },
                { row: 2, col: 2 },
                { row: 3, col: 3 }
            ]
        }];
        expect(findXMASPatterns(grid)).toEqual(expected);
    });

    test('should find overlapping XMAS patterns', () => {
        const grid = [
            ['X', 'X', '.', '.'],
            ['.', 'M', '.', '.'],
            ['.', 'A', 'A', '.'],
            ['.', 'S', '.', 'S']
        ];
        const expected = [{
            start: { row: 0, col: 0 },
            direction: 'down-right',
            pattern: [
                { row: 0, col: 0 },
                { row: 1, col: 1 },
                { row: 2, col: 2 },
                { row: 3, col: 3 }
            ]
        },{
            start: { row: 0, col: 1 },
            direction: 'down',
            pattern: [
                { row: 0, col: 1 },
                { row: 1, col: 1 },
                { row: 2, col: 1 },
                { row: 3, col: 1 }
            ]
        }];
        expect(findXMASPatterns(grid)).toEqual(expected);
    });

    test('should handle line endings', () => {
        const grid = [['X\\r', 'M\\r', 'A\\r', 'S\\r']];
        const expected = [{
            start: { row: 0, col: 0 },
            direction: 'right',
            pattern: [
                { row: 0, col: 0 },
                { row: 0, col: 1 },
                { row: 0, col: 2 },
                { row: 0, col: 3 }
            ]
        }];
        expect(findXMASPatterns(grid)).toEqual(expected);
    });
});
