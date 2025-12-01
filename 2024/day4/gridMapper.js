/**
 * Maps input content to a grid structure
 * @param {string} content - The input content to be mapped
 * @returns {Array<Array<string>>} The resulting grid
 */
export function mapToGrid(content) {
    if (!content) return [];
    
    return content
        .trim()
        .split('\n')
        .map(line => line.split(''));
}
