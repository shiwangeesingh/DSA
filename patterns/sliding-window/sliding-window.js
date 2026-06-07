function maxSubString(str) {
    let left = 0;
    let map = {};
    let max = 0;

    for (let right = 0; right < str.length; right++) {
        while (map[str[right]]) {
            delete map[str[left]];
            left++;
        }

        map[str[right]] = true;
        max = Math.max(max, right - left + 1);
    }

    return max;
}
console.log(maxSubString("abcabcadeffhbb"));

function maxsubarraysum(arr,n) {
    if (!arr || n <= 0 || arr.length < n) {
        return undefined;
    }

    let left = 0;
    let sum = 0;
    for(let i=0;i<n;i++) {
        sum = sum + arr[i];
    }
    let maxSum = sum;
    for(let right = n; right < arr.length; right++) {
        sum = sum - arr[left] + arr[right];
        left++;
        if(sum>maxSum){
            maxSum = sum;
        }
    }
    return maxSum;
}
console.log(maxsubarraysum([1,2,3,4,5,6,3],3));
