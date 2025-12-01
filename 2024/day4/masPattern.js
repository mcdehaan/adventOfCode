/**
 * Finds all complete MAS patterns in diagonal directions in the grid
 * @param {Array<Array<string>>} grid - The input grid to search
 * @returns {Array<{start: {row: number, col: number}, direction: string}>} Array of MAS pattern positions and directions
 */
export function findMASPatterns(grid) {
    if (!grid || grid.length === 0) return [];

    const directions = [
        { dx: 1, dy: 1, name: 'down-right' },  // diagonal down-right
        { dx: -1, dy: 1, name: 'down-left' },  // diagonal down-left
        { dx: -1, dy: -1, name: 'up-left' },   // diagonal up-left
        { dx: 1, dy: -1, name: 'up-right' }    // diagonal up-right
    ];

    const pattern = ['M', 'A', 'S'];
    const results = [];

    // Helper function to check if a position is within grid bounds
    const isInBounds = (row, col) => 
        row >= 0 && row < grid.length && col >= 0 && col < grid[0].length;

    // Helper function to get clean character at position
    const getChar = (row, col) => {
        if (!isInBounds(row, col)) return '';
        const cell = grid[row][col];
        return cell ? cell.replace(/\\r|\\n|\r|\n/g, '') : '';
    };

    // Helper function to check if a pattern exists starting from a position in a direction
    const checkPattern = (startRow, startCol, dx, dy) => {
        for (let i = 0; i < pattern.length; i++) {
            const row = startRow + (dy * i);
            const col = startCol + (dx * i);
            if (getChar(row, col) !== pattern[i]) {
                return false;
            }
        }
        return true;
    };

    // Check each position in the grid as a potential start of a pattern
    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid[0].length; col++) {
            // For each direction
            for (const dir of directions) {
                if (checkPattern(row, col, dir.dx, dir.dy)) {
                    results.push({
                        start: { row, col },
                        direction: dir.name,
                        pattern: pattern.map((_, i) => ({
                            row: row + (dir.dy * i),
                            col: col + (dir.dx * i)
                        }))
                    });
                }
            }
        }
    }

    return results;
}

/**
 * Finds all 'A' characters that are part of multiple MAS patterns
 * @param {Array<Object>} patterns - Array of MAS patterns found by findMASPatterns
 * @returns {Array<{row: number, col: number, count: number}>} Array of A positions and their pattern counts
 */
export function findMultiplePatternAs(patterns) {
    // Map to store A positions and their counts
    const aPositions = new Map();

    patterns.forEach(pattern => {
        // Calculate A position based on pattern start and direction
        let aRow = pattern.start.row;
        let aCol = pattern.start.col;

        // Move to A position (1 step in pattern direction)
        switch (pattern.direction) {
            case 'down-right':
                aRow += 1;
                aCol += 1;
                break;
            case 'down-left':
                aRow += 1;
                aCol -= 1;
                break;
            case 'up-left':
                aRow -= 1;
                aCol -= 1;
                break;
            case 'up-right':
                aRow -= 1;
                aCol += 1;
                break;
        }

        // Create a unique key for this position
        const key = `${aRow},${aCol}`;
        
        // Increment count for this position
        const count = (aPositions.get(key) || 0) + 1;
        aPositions.set(key, count);
    });

    // Convert to array of positions with counts > 1
    return Array.from(aPositions.entries())
        .filter(([_, count]) => count > 1)
        .map(([key, count]) => {
            const [row, col] = key.split(',').map(Number);
            return { row, col, count };
        });
}
