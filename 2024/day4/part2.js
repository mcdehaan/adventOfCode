import { readTextFile } from './fileReader.js';
import { mapToGrid } from './gridMapper.js';
import { findMASPatterns, findMultiplePatternAs } from './masPattern.js';

const content = readTextFile('./testdata/actual_data.txt');
const grid = mapToGrid(content);
const patterns = findMASPatterns(grid);
const multipleAs = findMultiplePatternAs(patterns);

console.log('Total number of diagonal MAS patterns:', patterns.length);
console.log('\nA characters that are part of multiple MAS patterns:');
multipleAs.forEach(a => {
    console.log(`Position [${a.row},${a.col}] is part of ${a.count} patterns`);
});
console.log(`Total number of A characters that are part of multiple MAS patterns: ${multipleAs.length}`);
