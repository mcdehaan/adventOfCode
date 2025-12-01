import { readTextFile } from './fileReader.js';
import { parseKeyValuePairs, parseArrays } from './parser.js';

const input = readTextFile('./testdata/test_data.txt');
const keyValuePairs = parseKeyValuePairs(input);
const arrays = parseArrays(input);

console.log('Key-Value Pairs:', keyValuePairs);
console.log('Arrays:', arrays);