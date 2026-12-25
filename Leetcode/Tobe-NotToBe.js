var expect = function(val) {
    return {
        toBe: function(value) {
            if (val === value) {
                return true;
            }
            throw new Error("Not Equal");
        },

        notToBe: function(value) {
            if (val !== value) {
                return true;
            }
            throw new Error("Equal");
        }
    };
};

console.log(expect(5).toBe(5));
console.log(expect(5).toBe(null));