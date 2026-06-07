function freqarr(arr1, arr2){
    let obj1 = {};
    if(!arr1.length || !arr2.length || arr1.length !== arr2.length){
        return false;
    }
    for(let i = 0; i < arr1.length; i++){
     obj1[arr1[i]*arr1[i]] = (obj1[arr1[i]] || 0) + 1;
    }
    for(let j = 0; j < arr2.length; j++){
        if(!obj1[arr2[j]]){
            console.log("false");
            return false;
        }
        obj1[arr2[j]]--;
    }
    console.log("true");
    return true;

}
freqarr([1,2,3], [1,4,10]);

function anagram(str1, str2){
    let obj1 = {};
    if(!str1.length || !str2.length || str1.length !== str2.length){
        return false;
    }
    for(let i = 0; i < str1.length; i++){
        obj1[str1[i]] = (obj1[str1[i]] || 0) + 1;
    }
    for(let j = 0; j < str2.length; j++){
        if(!obj1[str2[j]]){
            return false;
        }
        obj1[str2[j]]--;

    }
    return true;
}