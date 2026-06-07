function maximumsum(arr){
    let sum =arr[0];
    let max = arr[0]
    for(let i=1; i< arr.length; i++){
        sum = Math.max(arr[i], sum+arr[i]);
        max = Math.max(max, sum);
    }
    return max;
}

//console.log(maximumsum([10,6,9,0,-5,-3,1,5,9,-2]))

function maxstockProfit(arr){
    let minPrice = arr[0];
    let maxProfit =0;
    for(let i =1;i<arr.length;i++){
        let profit = arr[i] - minPrice;
        minPrice = Math.min(minPrice, arr[i]);
        maxProfit = Math.max(profit, maxProfit)
    }
    return maxProfit;
}

//console.log(maxstockProfit([7,1,5,3,6,4]));

function removeDuplicatesFromArray(arr){
    let map = new Map;
    for(let i=0; i< arr.length; i++){
        if(map.has(arr[i])) continue;
        else map.set(arr[i],true)
    }
    return [...map.keys()];
}

//console.log(removeDuplicatesFromArray([2,5,5,8,8,8,9,19,23,23]))

// two pointer approach when ever array is sorted
function removeDuplicatesFromSortedArray(arr){
    let j = 0;
    for(let i=1; i< arr.length; i++){
        if(arr[j] !== arr[i]) {
            j++;  //increase the count if unique value
            arr[j] = arr[i] //if unique value update arr[j]
        }
    }
    return j+1;
}

//console.log(removeDuplicatesFromSortedArray([2,5,5,8,8,8,9,19,23,23]));

function mergeTwoSortedArr(arr1, arr2){
    if(!Array.isArray(arr1) || arr1.length === 0) return arr2 || [];
    if(!Array.isArray(arr2) || arr2.length === 0) return arr1;

    let result = [];
    let i = 0;
    let j = 0;

    while(i < arr1.length && j < arr2.length){
        if(arr1[i] <= arr2[j]) {
            result.push(arr1[i]);
            i++;
        } else {
            result.push(arr2[j]);
            j++;
        }
    }

    while(i < arr1.length){
        result.push(arr1[i]);
        i++;
    }

    while(j < arr2.length){
        result.push(arr2[j]);
        j++;
    }

    return result;
}
//console.log(mergeTwoSortedArr([1,3,5,7,8,11],[4,6,8,9,10]))

function moveZerosToEnd(arr){
    let zeroCount = 0;
    let result = [];
    for(let i=0; i<arr.length; i++){
        if(arr[i] !== 0) {
            result.push(arr[i]);
        } else {
            zeroCount++;
        }
    }

    while(zeroCount){
        result.push(0);
        zeroCount--;
    }

    return result;
}

// console.log(moveZerosToEnd([1,0,0,3,5,6,0,0,0,8]))

function moveZerosToEndTwoPointerApproach(arr){ // space complexity O(1)
    let j = 0;
    for(let i=0; i<arr.length; i++){
        if(arr[i] !== 0) {
            //swap
            [arr[j],arr[i]] = [arr[i],arr[j]];
            j++;
        }
    }

    return arr;
}

//console.log(moveZerosToEndTwoPointerApproach([1,0,0,3,5,6,0,0,0,8]))

function findMissingNumber(arr){
    let missingNo = [];
    let map = new Map();

    // store frequency
    for(let i = 0; i < arr.length; i++){
        map.set(arr[i], (map.get(arr[i]) || 0) + 1);
    }

    // check from 1 to n
    for(let i = 1; i <= arr.length; i++){
        if(!map.has(i)){
            missingNo.push(i);
        }
    }

    return missingNo;
}


//console.log(findMissingNumber([4,3,2,7,8,2,3,1]))

function findElementAppearOnce(arr){
    let nums = [];
    let map = new Map;
    for(let i=0;i< arr.length;i++){
        map.set(arr[i],(map.get(arr[i])  || 0 )+ 1);

    }
    for(let [key, value] of map){
        if(value == 1) nums.push(key)
    }
    return nums;
}

console.log(findElementAppearOnce([2,2,1,3,4,3,5,7,9,1]))
