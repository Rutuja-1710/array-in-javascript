let arr1 = [1, 2, 3, 4];
let arr2 = [5, 6, 7, 8];

let sumArray = [];

for (let i = 0; i < arr1.length; i++) {
    sumArray[i] = arr1[i] + arr2[i];
}

console.log("Sum of individual index values:", sumArray);
