var map = function(arr, fn){

    const result = [];
    for(let i = 0; i<=arr.length-1; i++){
        result.push(fn(arr[i], i))
      }
    
    return result; 
    }
    
    function plusone(n){
     return  n + 1;
    }
    
    
    var arr = [ 1, 2, 3];
    const newArray = map(arr, plusone);
    console.log("Printed new array", newArray);
    