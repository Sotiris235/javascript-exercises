const sumAll = function(a, b) {
    if ((a < 0 || b < 0) || (!(Number.isInteger(a)) || !(Number.isInteger(b))) ){
        return "ERROR";
    }
    let min = 0, max = 0, sum = 0;
    if (a>b){
        max = a;
        min = b;
    }
    else{
        max = b;
        min = a;
    }

    for (i = min; i <= max; i++){
        sum += i;
    }
    return sum;
};

// Do not edit below this line
module.exports = sumAll;
