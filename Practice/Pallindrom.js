// Pallindrom 

const pallindromFn = function (str) {
    const pStr = str;
    var resultStr = "";
    for (let i = pStr.length - 1; i >= 0; i--) {
        resultStr = resultStr + pStr[i];
    }
    if (resultStr === pStr) {
        console.log("Pallindrom string!");
    } else {
        console.log("String is not pallindrom!");
    }
    return resultStr;
}

const result = pallindromFn("eurueiu");
console.log("String", result);