/**
 * Validates arrays against key-value pairs rules
 * @param {Array<{firstNumber: number, secondNumber: number}>} keyValuePairs 
 * @param {Array<Array<number>>} arrays 
 * @returns {Array<Array<number>>} Valid arrays that meet all conditions
 */
export function validateArrays(keyValuePairs, arrays) {
    return arrays.filter(array => isValidArray(array, keyValuePairs));
}

/**
 * Checks if a single array is valid according to all key-value pair rules
 */
function isValidArray(array, keyValuePairs) {
    // First filter: keep only pairs where both numbers exist in the array
    const pairsWithBothNumbers = keyValuePairs.filter(pair => 
        array.includes(pair.firstNumber) && array.includes(pair.secondNumber)
    );

    // If no pairs are left, the array is invalid
    if (pairsWithBothNumbers.length === 0) {
        return false;
    }

    // Second filter: check if all remaining pairs maintain correct order
    return pairsWithBothNumbers.every(pair => {
        const firstIndex = array.indexOf(pair.firstNumber);
        const secondIndex = array.indexOf(pair.secondNumber);
        return firstIndex < secondIndex;
    });
}
