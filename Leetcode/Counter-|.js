
var createCounter = function(init){
    var currentValue = init;

    return {
        increment: function(){
            return currentValue = currentValue + 1;
        },

         decrement: function(){
            return currentValue = currentValue - 1;
        },
        
        reset: function(){
            currentValue = init;
            console.log("check current value",currentValue)
            return currentValue;
        }


    }
}

var counter = createCounter(5);
counter.increment();
counter.decrement();

var counter = createCounter(0);
counter.increment(); 
counter.increment();
counter.decrement(); 
counter.reset(); 
counter.reset();