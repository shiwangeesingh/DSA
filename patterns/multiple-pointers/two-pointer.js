// function sumzero(arr) {
//     let obj = {};
//     let counter = 0;
//     let result = []
//     if(!arr.length) {
//         console.log("false");
//         return undefined;
//     }
//     while(arr[counter] < 0) {
//         obj[arr[counter]] = (obj[arr[counter]] || 0) + 1;
//         counter++;
//     }
//     let counter2 =arr.length -counter -1;

//     while(counter2 < arr.length) {
//         if(obj[-arr[counter2]]) {
//             result.push(-arr[counter2], arr[counter2]);
//             obj[-arr[counter2]]--;
//         }
//         counter2++;
//     }
//     console.log(result.length ? result : "undefined");
//     return result.length ? result : undefined;
// }
// sumzero([-3,-2,-1,0,1,2,3]);

function sumZero2Pointer(arr) {
    let left = 0;
    let right = arr.length - 1;
    let result = [];
    while(left < right) {
        const sum = arr[left] + arr[right];
        if(sum === 0) {
            result.push(arr[left], arr[right]);
            left++;
            right--;
        }
        else if(sum > 0){
            right--;
        }
        else{
            left++;
        }
    }
    return result.length ? result : undefined;
}
sumZero2Pointer([-3,-2,-1,0,1,2,3]);
