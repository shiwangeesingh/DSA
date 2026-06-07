function findMajorityItem(arr){
    let majorityCriteria = arr.length / 2;
    let map = new Map();

    for(let i = 0; i < arr.length; i++){
        map.set(arr[i], (map.get(arr[i]) || 0) + 1);

        if(map.get(arr[i]) > majorityCriteria){
            return arr[i];
        }
    }

    return -1; // if no majority element
}

//console.log(findMajorityItem([2,2,1,1,1,2,2,1])); // 2


// algo Boyer-Moore

function majorityElement(arr){
    let candidate = null;
    let count = 0;

    for(let num of arr){
        if(count === 0){
            candidate = num;
        }
        count += (num === candidate) ? 1 : -1;
    }

    return candidate;
}

function intersectionOfTwoArray(arr1, arr2){
    let map = new Map();
    let result = [];
    for(let i = 0; i < arr1.length; i++){
        map.set(arr1[i], (map.get(arr1[i]) || 0) + 1);
    }
    for(let j=0; j< arr2.length; j++){
        if(map.has(arr2[j]) && map.get(arr2[j]) > 0) {
            result.push(arr2[j]);
            map.set(arr2[j], map.get(arr2[j]) - 1);
        }
    }
    return result;
}

// console.log(intersectionOfTwoArray([1,2,3,4], [3,4,5,6]))
// console.log(intersectionOfTwoArray([1,2,2,3], [2,2,4]))

// function findHappyNumber(num){
//     let len =String(num).length;
//     let nums = [];
//     let sum = 0;
//     while(len > 0){ 
//         let mod  = 0; 
//         if(len === 0){
//             mod = num;
//         }
//        else
//          mod = num % Math.pow(10,len-1)
    
//        nums.push(mod);
//        num = Math.floor(num/10);    
//        len--;
//     }
//     for(let i=0;i< nums.length; i++){
//         sum = Math.pow(nums[i],1) + sum;
//     }
//     if(sum === 1) return true
//     return findHappyNumber(sum);
// }

// console.log(findHappyNumber(19));

//approcah 1
function isHappy(n){
    let seen = new Set();

    while(n !== 1 && !seen.has(n)){
        seen.add(n);
        n = getNext(n);
    }

    return n === 1;
}

function getNext(n){
    let sum = 0;
    while(n > 0){
        let digit = n % 10;
        sum += digit * digit;
        n = Math.floor(n / 10);
    }
    return sum;
}

console.log(isHappy(19)); // true

//linkedList approach
function isHappy1(n){
    let slow = n;
    let fast = getNext(n);

    while(fast !== 1 && slow !== fast){
        slow = getNext(slow);
        fast = getNext(getNext(fast));
    }

    return fast === 1;
}

function pivotIndex(arr){
    let total = 0;

    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }

    let leftSum = 0;
    for (let i = 0; i < arr.length; i++) {
        const rightSum = total - leftSum - arr[i];
        if(leftSum === rightSum){
            return i;
        }
        leftSum += arr[i];
    }

    return -1;
}

console.log(pivotIndex([2, 1, -1]));

function subArrayWithKSum(arr,k){
    let j = 0;
    let subArray = [];
    let sum = 0;

    for(let i = 0; i< arr.length; i++){
        sum = sum + arr[i];
        subArray.push(arr[i])
        if(sum === k) return subArray;
        if(sum> k) 
        {
            sum = sum-arr[j]+arr[i+1]
        }
    }
}

// running sum
function findRunningSum(arr){
    let sum = arr[0];
    for(let i=1; i< arr.length; i++){
        sum = sum + arr[i]
        arr[i] = sum;
    }
    return arr;
}
console.log(findRunningSum([1,3,5,6,7,8]))

// subset where sum equal to k
function subarraySum(arr, k){
    let map = new Map();
    map.set(0, 1);

    let sum = 0;
    let count = 0;

    for(let num of arr){
        sum += num;

        if(map.has(sum - k)){
            count += map.get(sum - k);
        }

        map.set(sum, (map.get(sum) || 0) + 1);
    }

    return count;
}

console.log(subarraySum([1,1,1], 2)); // 2


//find longest consicutive sequence in unsorted array


function findLongestConsecutiveSques(arr){
    if(arr.length === 0) return 0;

    arr.sort((a,b) => a - b);

    let count = 1;  // start with 1
    let max = 1;

    for(let i = 1; i < arr.length; i++){
        if(arr[i] === arr[i-1]){
            continue; // skip duplicates
        }
        else if(arr[i] === arr[i-1] + 1){
            count++;
        }
        else{
            count = 1;
        }

        max = Math.max(max, count);
    }

    return max;
}
//console.log(findLongestConsicutiveSques([100, 4, 200, 1, 3, 2]))

// product of all other element

// function productOfAllOtherElement(arr){
//     let product = 1;
//     for(let i=0;i< arr.length;i++){
//         product = product*arr[i];
//     }
//     for(let i =0; i< arr.length;i++){
//         arr[i] = product/arr[i];
//     }
//     return arr;
// }
function productExceptSelf(arr){
    let n = arr.length;
    let result = new Array(n).fill(1);

    // left product
    let left = 1;
    for(let i = 0; i < n; i++){
        result[i] = left;
        left *= arr[i];
    }

    // right product
    let right = 1;
    for(let i = n-1; i >= 0; i--){
        result[i] *= right;
        right *= arr[i];
    }

    return result;
}

console.log(productExceptSelf([1, 2, 3, 4]))
