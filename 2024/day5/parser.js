export function parseKeyValuePairs(input) {
    // Normalize line endings and split sections
    const sections = input.trim().split(/\n\n|\r\n\r\n/);
    if (sections.length < 2) {
        return [];
    }

    const pairsSection = sections[0];
    return pairsSection.split(/\n|\r\n/).map(line => {
        const [first, second] = line.split('|').map(Number);
        return { firstNumber: first, secondNumber: second };
    });
}

export function parseArrays(input) {
    // Normalize line endings and split sections
    const sections = input.trim().split(/\n\n|\r\n\r\n/);
    if (sections.length < 2) {
        return [];
    }

    const arraysSection = sections[1];
    return arraysSection.split(/\n|\r\n/).map(line => 
        line.split(',').map(Number)
    );
}
