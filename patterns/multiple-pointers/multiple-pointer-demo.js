function findSumZero(arr){
    if (!arr || arr.length < 2) return undefined;

    let i = 0;
    let j = arr.length - 1;

    while (i < j) {
        const sum = arr[i] + arr[j];
        if (sum === 0) return [arr[i], arr[j]];
        else if (sum > 0) j--;
        else i++;
    }
    
    return undefined;
}

console.log(findSumZero([-3, -1, 0, 1, 3])); // [−3, 3]

function countUniqueValue(arr){
    if (!arr || arr.length === 0) return 0;
    if (arr.length === 1) return 1;

    let count = 1;
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] !== arr[i - 1]) {
            count++;
        }
    }
    return count;
}

console.log(countUniqueValue([1, 1, 1, 2, 2, 3, 4, 5, 5])); // 5
