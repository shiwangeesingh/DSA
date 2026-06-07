function anagram(str1, str2) {
    //  important question will caps and small letters be considered as same or different
    //check if input is not proper or length of both strings are not same
    if(!str1 || ! str2 || (str1.length !== str2.length)) return false;

    //create 1 obj, this obj will store all the char in str1 and count of each charecter

    const obj ={};
    for(let item of str1){
        obj[item] = (obj[item] || 0) + 1;
    }
    //iterate through str2 if element at i position exists and value >0 inside the obj reduce 
    // the size by 1 else return false
    for(let i=0;i< str2.length;i++){
        if(obj[str2[i]]) obj[str2[i]]--;
        else return false;
    }
    // return true at the end
    return true;
}

console.log(anagram("papa","apap"))
console.log(anagram("ccdd","adcv"))


//AI suggestion: The above code is a function that checks if two strings are anagrams of each other. An anagram is a word or phrase formed by rearranging the letters of another, such as "listen" and "silent".
function areAnagrams(str1, str2) {
    if (!str1 || !str2) return false;

    const normalize = s => s.replace(/\s+/g, "").toLowerCase();
    const a = normalize(str1);
    const b = normalize(str2);

    if (a.length !== b.length) return false;

    const counts = {};
    for (const char of a) {
        counts[char] = (counts[char] || 0) + 1;
    }

    for (const char of b) {
        if (!counts[char]) return false;
        counts[char]--;
    }

    return true;
}