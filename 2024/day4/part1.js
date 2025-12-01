import { readTextFile } from './fileReader.js';
import { mapToGrid } from './gridMapper.js';
import { findXMASPatterns } from './xmasPattern.js';

const content = readTextFile('./testdata/actual_data.txt');
const grid = mapToGrid(content);
const patterns = findXMASPatterns(grid);

console.log(`Found ${patterns.length} XMAS patterns:`);
patterns.forEach(pattern => {
    console.log(`- Pattern at (${pattern.start.row}, ${pattern.start.col}) going ${pattern.direction}`);
});
console.log(`Total number of XMAS patterns: ${patterns.length}`); 
