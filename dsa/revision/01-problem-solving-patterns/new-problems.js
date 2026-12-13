function sameFrequency(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  let freqCounter1 = {};
  let freqCounter2 = {};
  for (let val of str1) {
    freqCounter1[val] = (freqCounter1[val] || 0) + 1;
  }
  for (let val of str2) {
    freqCounter2[val] = (freqCounter2[val] || 0) + 1;
  }

  for (let key in freqCounter1) {
    if (!(key in freqCounter2)) {
      return false;
    }
    if (freqCounter2[key] !== freqCounter1[key]) {
      return false;
    }
  }
  return true;
}

console.log(sameFrequency("182", "281")); //true
console.log(sameFrequency("34", "14")); // false
console.log(sameFrequency("3589578", "5879385")); //true
console.log(sameFrequency("22", "222")); //false
