function sortByStringLength(arr) {
    return arr.sort((str1, str2) => str1.length - str2.length);
}
console.log(sortByStringLength(["Telescopes", "Glasses", "Eyes", "Monocles"]));