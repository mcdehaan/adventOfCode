import { expect, test, describe } from "bun:test";
import { readTextFile } from './fileReader.js';

describe('readTextFile', () => {
    test('should correctly read test_input.txt', () => {
        const expectedContent = "MMMSXXMASM\r\nMSAMXMSMSA\r\nAMXSXMAAMM\r\nMSAMASMSMX\r\nXMASAMXAMM\r\nXXAMMXXAMA\r\nSMSMSASXSS\r\nSAXAMASAAA\r\nMAMMMXMMMM\r\nMXMXAXMASX";
        const content = readTextFile('./testdata/test_data.txt');
        console.log('Actual content:', content);
        console.log('Expected content:', expectedContent);
        expect(content.trim()).toBe(expectedContent);
    });

    test('should throw error for non-existent file', () => {
        expect(() => {
            readTextFile('./nonexistent.txt');
        }).toThrow('Error reading file');
    });
});
