
//const productPrices = [20, 35, 50, 75, 100]; //includes()
// 1. Check whether the array contains the value 50.
// 2. Display true if the value exists.
// 3. Display false if the value does not exist.

function checkProduct(arr) {
  
    if(arr.includes(50)){
        console.log("value is present in an array");
    }else{
        console.log("value is not present");
    }
}


checkProduct([20, 35, 50, 75, 100]);