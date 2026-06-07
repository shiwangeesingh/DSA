function maxSumArray(arr, n) {
    // Validate input
    if (!arr || arr.length < n || n <= 0) return undefined;
    
    // Calculate sum of first window
    let sum = 0;
    for (let i = 0; i < n; i++) {
        sum += arr[i];
    }
    
    let max = sum;
    
    // Slide the window: remove first element, add next element
    for (let i = n; i < arr.length; i++) {
        sum = sum - arr[i - n] + arr[i];
        max = Math.max(max, sum);
    }
    
    return max;
}

console.log(maxSumArray([1, 4, 2, 10, 2, 3, 1, 0, 20], 4)); // 24