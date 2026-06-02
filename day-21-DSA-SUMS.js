//1. Largest Number in Array
function Largest(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
   if (arr[i] > max) {
    max = arr[i];
   }
  }
  return max;
}
console.log(Largest([3, 7, 2, 9, 5]));


//2. Reverse String
function reverseStr(str) {
   return str.split("").reverse().join("");
}
console.log(reverseStr("vitesh"));


//3. Count Vowels
function countVowels(str) {
  let count = 0;
  let vowels = "aeiou";
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("vitesh"));