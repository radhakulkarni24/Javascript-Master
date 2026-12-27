var filter = function(arr, fn){
    const result = [];
    for(let i = 0; i <= arr.length-1; i++){
        if(fn(arr[i],i)){
            result.push(arr[i]);
        }
    }
    return result;
    }
    
    function greaterThan10(n){
        return n > 10;
    }
    
    function firstIndex(n, i){
        return i === 0;
    }
    
    function plusOne(n){
        return n+1;
    }
    
    
    var arr = [0,10,20,30]
    var filteredArr = filter(arr, greaterThan10)
    console.log("Print new array:",filteredArr);