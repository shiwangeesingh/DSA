function getDigit(num, place) {
    return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
}

function digitCount(num) {
    if (num === 0) {
        return 1;
    }

    return Math.floor(Math.log10(Math.abs(num))) + 1;
}

function mostDigits(nums) {
    let maxDigits = 0;

    for (let i = 0; i < nums.length; i++) {
        maxDigits = Math.max(maxDigits, digitCount(nums[i]));
    }

    return maxDigits;
}

function radixSort(nums) {
    const maxDigitCount = mostDigits(nums);
    let result = [...nums];

    for (let k = 0; k < maxDigitCount; k++) {
        const digitBuckets = Array.from({ length: 10 }, () => []);

        for (let i = 0; i < result.length; i++) {
            const digit = getDigit(result[i], k);
            digitBuckets[digit].push(result[i]);
        }

        result = [].concat(...digitBuckets);
    }

    return result;
}

console.log(radixSort([23, 345, 5467, 12, 2345, 9852]));
