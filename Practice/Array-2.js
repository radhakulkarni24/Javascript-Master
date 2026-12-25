//const colors = ["Red", "Blue", "Green"];
//change blue to black

function arrayFunctions(arr) {
    console.log("array", arr);
    arr[1] = "pink";
    console.log("updated arr", arr);

}
arrayFunctions(["Red", "Blue", "Green"]);


///calculate sum of an array elements 
const numbers = [5, 10, 15, 20];
var sum = 0;
for (let i = 0; i < numbers.length; i++) {

    sum = numbers[i] + sum;

}
console.log("check sum", sum);

//Find the average
//const marks = [70, 80, 90, 60, 100];
//avarage = sum of elemenets + total arr count 

function findAvg(arr) {

    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = arr[i] + sum;
    }
    console.log("sum", sum);
    const len = arr.length;
    console.log("len", len);
    let avg = sum / arr.length;
    console.log("avg", avg);
    return avg

}
findAvg([70, 80, 90, 60, 100]);


const names = ["Radha", "Priya", "Amit", "Rahul"];
//using forEach and for

names.forEach(element => {
    console.log(element)
});
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}


//Question 9 – Reverse an array
//reverse()
//const numbers = [10, 20, 30, 40, 50];

function reverseFunction(arr) {
    const reverseArr = arr.reverse();
    console.log("Reverse array", reverseArr);

}
reverseFunction([10, 20, 30, 40, 50]);



