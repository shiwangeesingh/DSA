function uniqueValues(arr) {
    let obj = {};
    let result = [];    
    if(!arr.length) {
        console.log("0");
        return 0;
    }
    for(let i = 0; i < arr.length; i++) {
        obj[arr[i]] = (obj[arr[i]] || 0) + 1;
    }
    for(let key in obj) {
        if(obj[key] === 1) { 
            result.push(Number(key));
        }
    }
    return result.length ? result : 0;
}
// console.log(uniqueValues([1,1,1,2,3,4,5,5,6]));

function countUniqueValues(arr){
  // add whatever parameters you deem necessary - good luck!

    let left = 0;
    let right =   1;
    let result = []
    if(!arr.length) {
        return 0;
    }
    let count =0
    console.log(arr)
    while(right < arr.length) {
    // for(let i = 0; i < arr.length; i++) {
        if(arr[left] === arr[right]) {
            count++;
            right++;
        }
        else {
            result.push(arr[left])
            left = right
            right++

            
        };
    }
    console.log(arr)
    return result
}
// countUniqueValues([1,1,1,2,3,4,5,5,6]);

function countUniqueValues1(arr){
  // add whatever parameters you deem necessary - good luck!

    let left = 0;
   
    if(!arr.length) {
        return 0;
    }

    for(let i = 1; i < arr.length; i++) {
        if(arr[left] != arr[i]) {
           arr[left] = arr[i]
           left++
        }
    }
    console.log(arr, left+1)
    return left+1;
}
countUniqueValues1([1,1,1,2,3,4,5,5,6]);