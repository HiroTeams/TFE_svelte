export const parseNumber = (number): number => {
    if (!isNaN(parseFloat(number)) && !isNaN(number - 0)){
        return +number
    }
    return undefined;
}