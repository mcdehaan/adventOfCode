import { mapToGrid } from './gridMapper.js';

describe('mapToGrid', () => {
    test('should return empty array for empty input', () => {
        expect(mapToGrid('')).toEqual([]);
    });

    test('should map single line to single row grid', () => {
        const input = '123';
        const expected = [['1', '2', '3']];
        expect(mapToGrid(input)).toEqual(expected);
    });

    test('should map multiple lines to 2D grid', () => {
        const input = '123\n456\n789';
        const expected = [
            ['1', '2', '3'],
            ['4', '5', '6'],
            ['7', '8', '9']
        ];
        expect(mapToGrid(input)).toEqual(expected);
    });

    test('should handle empty lines', () => {
        const input = '123\n\n456';
        const expected = [
            ['1', '2', '3'],
            [],
            ['4', '5', '6']
        ];
        expect(mapToGrid(input)).toEqual(expected);
    });
});
