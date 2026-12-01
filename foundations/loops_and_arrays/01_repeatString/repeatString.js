const repeatString = function(string, num) {
    if (num<0){
        return "ERROR";
    }
    let str = []
    for (i = 0; i<num; i++){
        str.push(string);
    }
    return str.join("");

    //instead of array I could use string directly
};

// Do not edit below this line
module.exports = repeatString;
